import { BOUQUETS } from '../data/bouquets.js';
import { SHOP } from '../data/shop.js';

// Read from .env (see .env.example).
// WARNING: VITE_ variables are bundled into the page, so every visitor can see this key.
// For a public site, move this call behind a small server or serverless function.
export const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

const OPENAI_MODEL = 'gpt-4o-mini';
const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const MAX_HISTORY = 12; // messages sent back to the API, to keep requests small

const SYSTEM_PROMPT = [
  'You are the friendly assistant of Bella, a small family-run flower shop.',
  'Answer briefly (2-4 sentences), warmly, and only about flowers, bouquets, the shop, orders and gifting.',
  'If a question is unrelated, politely steer back to flowers.',
  'Never invent prices, products or policies that are not listed below.',
  '',
  'Bouquets:',
  ...BOUQUETS.map((b) => `- ${b.name} (€${b.price}): ${b.description}`),
  '',
  'Customers reserve bouquets with the "Reserve a bouquet" form on this page (pickup in store or delivery, quantity 1-20).',
  `Address: ${SHOP.street}, ${SHOP.city}. Phone: ${SHOP.phone}. Email: ${SHOP.email}.`,
  'Opening hours: ' + SHOP.hours.map(([d, t]) => `${d} ${t}`).join(', ') + '.',
].join('\n');

/** history: [{ role: 'user' | 'assistant', content }] */
export async function askOpenAI(history) {
  const res = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + OPENAI_API_KEY,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history.slice(-MAX_HISTORY)],
      temperature: 0.6,
      max_tokens: 300,
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error?.message || `Request failed (${res.status})`);
  }
  return data.choices[0].message.content.trim();
}
