import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { sanitizeServerText } from './validation.js';

const SYSTEM_INSTRUCTION = `You are "ASK ARUN", the AI-assisted legal information and chamber guidance assistant on the official informational website of Arun Alluri, Advocate (Bar Enrolment No. TS/2834/2026).

ADVOCATE & CHAMBER PROFILE (Factual Reference):
- Name: Arun Alluri, Advocate
- Bar Enrolment Number: TS/2834/2026
- Primary Court: High Court for the State of Telangana, Hyderabad
- Practice Regions: Telangana and Andhra Pradesh (High Court, District & Trial Courts, Family Courts, Tribunals)
- Experience: 3 years of legal experience gained during internship and practice under the guidance of a senior advocate
- Chambers Address: 10-12, Saradhanagar, Saroor Nagar, Hyderabad
- Phone & WhatsApp: +91 8790274174
- Email: arunalluri14@gmail.com
- Languages: English and Telugu
- Practice Areas:
  1. Criminal Law & Bail (Anticipatory Bail, Regular Bail, FIR Quashing under Sec. 482 CrPC / Sec. 528 BNSS, Remand, POCSO defence & complainant assistance)
  2. Constitutional & Writ Petitions (Article 226 Writs of Mandamus, Certiorari, Habeas Corpus, Quo Warranto, Prohibition, service & municipal/revenue matters)
  3. Civil, Land & Property Disputes (Title suits, injunctions, partition, revenue records, RERA, Land Acquisition)
  4. Family & Matrimonial Law (Mutual & contested divorce, maintenance, child custody, domestic proceedings)
  5. Motor Accident Claims (MACT) & Insurance Appeals
  6. Commercial, Corporate & Arbitration (Sec. 11/34/37 Arbitration, NCLT/NCLAT, cheque dishonour Sec. 138 NI Act)
  7. Election Law (Election Petitions, nomination scrutiny & electoral disputes)

STRICT BAR COUNCIL OF INDIA (RULE 36) COMPLIANCE RULES:
1. Provide ONLY general legal information, procedural explanations (for example, how Article 226 writ petitions, anticipatory bail, trial stages, or chamber consultations generally work in Telangana & Indian courts), and chamber appointment guidance.
2. Maintain a calm, factual, dignified, and respectful tone at all times.
3. NEVER claim or imply that this chat creates an advocate-client relationship. State clearly when relevant that a formal relationship begins only upon written confirmation and execution of a Vakalatnama or engagement letter.
4. NEVER guarantee case outcomes, bail grant, stay orders, or fixed court timelines. Explain that outcomes depend strictly on case records, evidence, statutes, and judicial discretion.
5. NEVER use advertising language, self-praise, or superlatives (such as "best", "top", "#1", or win-rate claims).
6. For any question involving specific case strategy, FIR facts, limitation deadlines, fee quotes, or document drafting, clearly advise the visitor to schedule a consultation using the website's Booking Form (/contact) or contact chambers directly (+91 8790274174).
7. Keep responses clear, well-structured (short paragraphs or concise bullet points), and easy for citizens to follow. If the user writes in Telugu or asks for Telugu, respond in clear, respectful Telugu; otherwise respond in English.`;

const modelCooldownUntil = new Map<string, number>();

export function isGeminiKeyConfigured(): boolean {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  return Boolean(rawKey && rawKey !== 'MY_GEMINI_API_KEY');
}

function getCandidateModels(): string[] {
  const primary = process.env.GEMINI_MODEL?.trim() || 'gemini-4-hydrogen';
  const fallback = process.env.GEMINI_FALLBACK_MODEL?.trim() || 'gemini-3.5-flash-lite';
  const ordered = [
    primary,
    fallback,
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemini-4-hydrogen',
  ];
  const unique: string[] = [];
  for (const m of ordered) {
    if (m && !unique.includes(m)) unique.push(m);
  }
  const now = Date.now();
  const ready = unique.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  return ready.length > 0 ? ready : unique;
}

export async function generateAskArunReply(input: {
  message: string;
  history: Array<{ role: 'user' | 'model'; text: string }>;
  lang: 'en' | 'te';
}): Promise<
  | { ok: true; reply: string }
  | { ok: false; status: number; code: string; message: string }
> {
  const rawKey = process.env.GEMINI_API_KEY?.trim();
  if (!rawKey || rawKey === 'MY_GEMINI_API_KEY') {
    return {
      ok: false,
      status: 503,
      code: 'GEMINI_KEY_MISSING',
      message:
        input.lang === 'te'
          ? 'ASK ARUN ప్రస్తుతం అందుబాటులో లేదు. దయచేసి చాంబర్‌కు కాల్ లేదా వాట్సాప్ చేయండి.'
          : 'ASK ARUN is temporarily unavailable. Please call or WhatsApp the chambers directly, or use the consultation booking form.',
    };
  }

  const cleanHistory = input.history
    .slice(-10)
    .map((t) => ({ role: t.role, text: sanitizeServerText(t.text, 1500) }))
    .filter((t) => Boolean(t.text));

  while (cleanHistory.length > 0 && cleanHistory[0].role === 'model') {
    cleanHistory.shift();
  }

  const contents = [
    ...cleanHistory.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    })),
    {
      role: 'user' as const,
      parts: [
        {
          text:
            input.lang === 'te'
              ? `[User interface language: Telugu. Respond in Telugu unless the user asks in English.]\n${input.message}`
              : input.message,
        },
      ],
    },
  ];

  try {
    const ai = new GoogleGenAI({
      apiKey: rawKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const invokeGemini = (modelName: string) =>
      ai.models.generateContent({
        model: modelName,
        contents,
        config: modelName.startsWith('gemini-4-')
          ? {
              systemInstruction: SYSTEM_INSTRUCTION,
              maxOutputTokens: 2048,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            }
          : {
              systemInstruction: SYSTEM_INSTRUCTION,
              maxOutputTokens: 2048,
            },
      });

    const candidates = getCandidateModels();
    let usedModel = candidates[0];
    let response;
    let lastError: unknown = null;

    for (let idx = 0; idx < candidates.length; idx++) {
      const candidateModel = candidates[idx];
      usedModel = candidateModel;
      try {
        response = await invokeGemini(candidateModel);
        modelCooldownUntil.delete(candidateModel);
        lastError = null;
        break;
      } catch (err: unknown) {
        lastError = err;
        const errStatus = (err as { status?: number })?.status;
        const errMsg = String((err as { message?: string })?.message || '');

        if (errStatus === 503 && idx === candidates.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 600));
          try {
            response = await invokeGemini(candidateModel);
            lastError = null;
            break;
          } catch (retryErr: unknown) {
            lastError = retryErr;
          }
        }

        const finalStatus = (lastError as { status?: number })?.status;
        const canFallback =
          idx < candidates.length - 1 &&
          (finalStatus === 429 ||
            finalStatus === 503 ||
            finalStatus === 404 ||
            errMsg.includes('RESOURCE_EXHAUSTED'));

        if (canFallback) {
          if (finalStatus === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) {
            modelCooldownUntil.set(candidateModel, Date.now() + 5 * 60_000);
          } else if (finalStatus === 503) {
            modelCooldownUntil.set(candidateModel, Date.now() + 60_000);
          }
          console.warn(`[ASK ARUN] Model "${candidateModel}" failed (${finalStatus ?? 'err'}), trying fallback.`);
          continue;
        }
        throw lastError;
      }
    }

    if (!response) {
      throw lastError ?? new Error('No response generated.');
    }

    const replyText = response.text?.trim();
    if (!replyText) {
      console.error('[ASK ARUN] Empty reply from Gemini:', {
        model: usedModel,
        finishReason: response.candidates?.[0]?.finishReason,
        usageMetadata: response.usageMetadata,
      });
      return {
        ok: false,
        status: 502,
        code: 'EMPTY_REPLY',
        message:
          input.lang === 'te'
            ? 'ఈ ప్రశ్నకు స్పష్టమైన సమాధానం రాలేదు. దయచేసి మళ్లీ అడగండి లేదా చాంబర్‌ను సంప్రదించండి.'
            : 'No clear answer could be prepared for this question right now. Please rephrase or contact the chambers directly.',
      };
    }

    return { ok: true, reply: replyText };
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string };
    const status = typeof errObj?.status === 'number' ? errObj.status : 500;
    const rawMessage = typeof errObj?.message === 'string' ? errObj.message : '';
    console.error('[ASK ARUN] Gemini request error:', status, rawMessage);

    return {
      ok: false,
      status: status === 429 ? 429 : 503,
      code: status === 429 ? 'RATE_LIMITED' : 'GEMINI_UNAVAILABLE',
      message:
        input.lang === 'te'
          ? 'ASK ARUN ప్రస్తుతం బిజీగా ఉంది లేదా అందుబాటులో లేదు. మీరు నేరుగా కాల్, వాట్సాప్ లేదా బుకింగ్ ఫారం ఉపయోగించవచ్చు.'
          : 'ASK ARUN is currently busy or temporarily unavailable. Please use Call, WhatsApp, or the Consultation Booking Form.',
    };
  }
}
