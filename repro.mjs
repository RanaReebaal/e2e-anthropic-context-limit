import { createAnthropic } from '@ai-sdk/anthropic';
import { generateText } from 'ai';
import { isContextOverflow } from '@e2e-dev/core/lib/agent/model/overflow';

// What the Anthropic Messages API sends when input + max_tokens is over the
// context window, though the input alone fits (e2e asks for 8192 output tokens).
const anthropicSays = (message) => async () =>
  new Response(JSON.stringify({ type: 'error', error: { type: 'invalid_request_error', message } }), {
    status: 400,
    headers: { 'content-type': 'application/json' },
  });

async function classify(message) {
  const anthropic = createAnthropic({ apiKey: 'sk-ant-example', fetch: anthropicSays(message) });
  try {
    await generateText({ model: anthropic('claude-sonnet-4-5'), prompt: 'hi', maxOutputTokens: 8192, maxRetries: 0 });
  } catch (error) {
    console.log(`${error.statusCode} ${error.message}`);
    console.log(`isContextOverflow: ${isContextOverflow(error)}\n`);
  }
}

// Input + max_tokens over the window: not recognized (prints false).
await classify(
  'input length and `max_tokens` exceed context limit: 196000 + 8192 > 200000, decrease input length or `max_tokens` and try again',
);

// Control, input alone over the window: recognized (prints true).
await classify('prompt is too long: 213462 tokens > 200000 maximum');
