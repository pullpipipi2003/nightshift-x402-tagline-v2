import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const tagline = 'Nightshift measures real on-chain x402 agent-payment volume, minus wash, corrected in public.';
writeFileSync(out + '/entry.txt', tagline, 'utf8');
