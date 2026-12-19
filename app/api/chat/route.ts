import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts';
import { HumanMessage, AIMessage } from '@langchain/core/messages';
import { safetyGuides } from '../../../src/data/safetyGuides.mjs';

export const runtime = 'nodejs';
type ChatMessage = { role: 'user' | 'assistant'; content: string };
export async function POST(request: Request) {
  if (!process.env.GOOGLE_API_KEY) return Response.json({ error: 'The AI assistant is not configured yet.' }, { status: 503 });
  let payload: { messages?: unknown };
  try { payload = await request.json() as { messages?: unknown }; } catch { return Response.json({ error: 'Invalid request body.' }, { status: 400 }); }
  if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > 20) return Response.json({ error: 'Send between 1 and 20 messages.' }, { status: 400 });
  const history = (payload.messages as ChatMessage[])
    .filter((item) => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string')
    .map((item) => ({ role: item.role, content: item.content.trim().slice(0, 2500) }))
    .filter((item) => item.content.length > 0)
    .slice(-12)
    .map((item) => item.role === 'user' ? new HumanMessage(item.content) : new AIMessage(item.content));
  if (!history.length || !(history.at(-1) instanceof HumanMessage)) return Response.json({ error: 'A user message is required.' }, { status: 400 });
  try {
    const safetyGuidance = safetyGuides.map((guide) =>
      `${guide.title}: ${guide.prevent.join(' ')}`
    ).join('\n');
    const prompt = ChatPromptTemplate.fromMessages([
      ['system', `You are CyberShield’s educational account-safety guide. Give calm, practical steps about account security, phishing, privacy, and recovery. Ground answers in CyberShield’s Safety Guides:\n${safetyGuidance}\nNever claim to detect a compromise or inspect a user’s devices/accounts. Never request or repeat passwords, one-time codes, recovery codes, or secrets. For suspicious logins, review activity through the service’s official website, sign out unknown sessions, change the password, and enable two-factor authentication. For phishing, pause before clicking, open the official app or type the known address, and never share passwords or codes. Direct users to the service’s official website and support for account-specific action. For urgent threats, recommend a trusted adult or the appropriate local emergency/support service. Keep answers concise, distinguish general advice from account-specific action, and do not invent facts.`],
      new MessagesPlaceholder('history'),
    ]);
    const model = new ChatGoogleGenerativeAI({ model: process.env.GEMINI_MODEL || 'gemini-2.0-flash', temperature: 0.3, maxOutputTokens: 700, apiKey: process.env.GOOGLE_API_KEY });
    const result = await prompt.pipe(model).invoke({ history });
    const answer = typeof result.content === 'string'
      ? result.content.trim()
      : result.content.map((part) => 'text' in part ? part.text : '').join('').trim();
    if (!answer) return Response.json({ error: 'The assistant returned no answer. Please try again.' }, { status: 502 });
    return Response.json({ answer });
  } catch (error) {
    console.error('CyberShield chatbot request failed', error instanceof Error ? error.message : 'Unknown error');
    return Response.json({ error: 'The assistant could not answer right now. Please try again.' }, { status: 502 });
  }
}
