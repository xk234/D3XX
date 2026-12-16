# D3XX

Standalone, offline-first D3XX v2 packet application.

## Features

- Text, multiple files, folder selection, and CORS-permitted URL fetching.
- One compact binary D3XX packet per operation.
- 128 KiB default independently compressed chunks; WASM GZIP is retained only when smaller than the source chunk.
- AES-256-GCM authenticated encryption for every record.
- PBKDF2-HMAC-SHA-256 key derivation (310,000 iterations), random per-packet salt and nonce prefix, monotonic per-record nonce sequence.
- Authenticated metadata, record ordering, file sizes, chunk ordering, and final packet-completion summary.
- A dedicated Web Worker handles compression, key derivation, encryption, decryption, and decompression. The UI thread handles controls, input streaming, fetch, and output assembly.
- No built-in password, no legacy packet decoder, and no invisible-character cover encoding.

## Packet v2 layout

A 33-byte header contains magic, version, chunk size, salt, and random 64-bit nonce prefix. Each record has a 22-byte authenticated frame and AES-GCM ciphertext/tag. Record sequence is encoded into the 96-bit nonce as the random 64-bit prefix plus a 32-bit monotonic counter. Metadata is encrypted as record zero; file chunks follow; a final authenticated record closes the packet and verifies aggregate sizes and counts. Data chunks are independently GZIP-compressed using bundled WASM only when the compressed chunk is smaller.

Each record uses the complete header and record frame as AES-GCM additional authenticated data. The format is binary; no cover IDs or text padding are used.

## Development

Run npm install, npm run dev, and npm run build.

Cloudflare Pages: build command npm run build, output directory dist, root directory /.

## Limitations

URL fetching requires the remote server to allow browser CORS access. ZIP files are preserved as files; archives are not unpacked before encryption. Folder restoration currently offers individual restored files for download; directory-save support can be added where supported by the browser.
