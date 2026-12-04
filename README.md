# Anthropic context-limit error not read as a context overflow

Anthropic answers HTTP 400 "input length and `max_tokens` exceed context limit" when the input fits the context window but the input plus `max_tokens` does not. `isContextOverflow` from `@e2e-dev/core` returns `false` for it.

```
npm install
node repro.mjs
```

Expected `isContextOverflow: true` for both errors. The context-limit error prints `false`; the "prompt is too long" control prints `true`.
