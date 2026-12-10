import { GoogleGenAI } from '@google/genai';
import { runtimeConfig, buildContextMessages } from '../resources/sspl-bodh-84193792/config';
import { ScopeTopic } from '../types';

const ai = new GoogleGenAI({
  apiKey: process.env.API_KEY,
});

/**
 * Extracts Topic line if provided by the model prompt standard:
 * "Topic: [topic name]"
 */
export function parseModelTopic(rawText: string): { topic: ScopeTopic; cleanText: string } {
  if (!rawText) return { topic: 'General', cleanText: '' };

  const match = rawText.match(/^Topic:\s*([^\n\r]+)/i);
  if (match) {
    const rawTopic = match[1].trim();
    const cleanText = rawText.replace(/^Topic:\s*[^\n\r]+(\r?\n)+/i, '').trim();

    let recognizedTopic: ScopeTopic = 'General';
    if (/Governance/i.test(rawTopic)) recognizedTopic = 'Governance';
    else if (/Regulations/i.test(rawTopic) || /Compliance/i.test(rawTopic)) recognizedTopic = 'Regulations & Compliance';
    else if (/Risk/i.test(rawTopic)) recognizedTopic = 'Risk Management';
    else if (/Technology/i.test(rawTopic)) recognizedTopic = 'Technology';
    else if (/Cyber/i.test(rawTopic) || /Security/i.test(rawTopic)) recognizedTopic = 'Information & Cyber Security';
    else if (/Not in scope/i.test(rawTopic)) recognizedTopic = 'Not in scope';

    return { topic: recognizedTopic, cleanText: cleanText || rawText };
  }

  return { topic: 'General', cleanText: rawText };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Streams response from Gemini, injecting system instructions and buildContextMessages
 * as contextual few-shot grounding per runtimeConfig specifications.
 */
export async function askSahakarBodhStream(
  history: { role: 'user' | 'model'; text: string }[],
  userMessage: string,
  onChunk: (partialText: string) => void,
  maxRetries = 2
): Promise<string> {
  const systemInstructionText =
    runtimeConfig.systemInstruction?.parts?.[0]?.text ||
    'You are "Sahakar Saarthi Assistant", an informational assistant for staff of Rural Cooperative Banks.';

  // Map buildContextMessages into the chat contents to supply verified grounding examples
  const fewShotContext = buildContextMessages.map((msg) => ({
    role: msg.content.role,
    parts: msg.content.parts.map((p) => ({ text: p.text || '' })),
  }));

  const contents = [
    ...fewShotContext,
    ...history.slice(-8).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  let lastError: any = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      if (attempt > 0) {
        await wait(1000 * Math.pow(2, attempt - 1));
      }

      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction: systemInstructionText,
          temperature: runtimeConfig.generationConfig?.temperature ?? 0.2,
        },
      });

      let fullText = '';
      for await (const chunk of responseStream) {
        if (chunk.text) {
          fullText += chunk.text;
          onChunk(fullText);
        }
      }

      return fullText;
    } catch (err: any) {
      console.warn(`Attempt ${attempt + 1} failed:`, err);
      lastError = err;

      if (err?.status === 400 || err?.message?.includes('INVALID_ARGUMENT')) {
        break;
      }
    }
  }

  throw lastError || new Error('Unable to contact knowledge assistant');
}
