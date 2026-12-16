# D3XX

Standalone, offline-first D3XX packet application.

## Current migration milestone

This first extraction establishes the standalone Vite project and preserves the original D3XX v1 packet decoder as a compatibility module. It intentionally does not expose the old encoder or the old multi-file wrapper as the new packet format.

The next engine milestone is a compact, versioned D3XX packet with authenticated chunk records, bounded-memory processing, adaptive GZIP (keep compressed bytes only when smaller), and a verified WASM compression adapter. Existing {{# ... #}} packets remain readable through the compatibility decoder.

## Development

- npm install
- npm run dev
- npm run build

Cloudflare Pages: build command npm run build, output directory dist.

## Security notes

- D3XX uses AES-256-GCM authenticated encryption and PBKDF2-SHA-256 in the legacy compatibility format.
- The old built-in passphrase is public in client-side source. It is for compatibility/convenience only, not private encryption. Use a strong custom passphrase for sensitive data.
- Do not treat experimental XOR/classical ciphers as secure encryption.
