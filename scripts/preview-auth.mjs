// Opt-in authenticated local development; the normal guest preview remains isolated.
// Firebase Web SDK configuration is public client metadata, not a service-account key.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const configURL = 'https://placementai-career-studio-6f2b.saltywolf513.chatgpt.site/firebase-config.js';
const allowed = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'measurementId'];
const required = ['apiKey', 'authDomain', 'projectId', 'appId'];

export function validateConfig(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Expected a Firebase Web App configuration object.');
  if (Object.keys(value).some(k => !allowed.includes(k))) throw Error('Only Firebase Web App fields are allowed; never use service-account keys.');
  for (const k of Object.keys(value)) {
    if (typeof value[k] !== 'string' || !value[k].trim() || value[k].length > 300) throw Error(`Invalid Firebase field: ${k}`);
  }
  for (const k of required) if (!value[k]) throw Error(`Missing Firebase Web App field: ${k}`);
  if (!/^AIza[A-Za-z0-9_-]{20,}$/.test(value.apiKey) || !/^[a-z0-9][a-z0-9-]{3,62}$/.test(value.projectId) || !/^\d+:\d+:web:[a-f0-9]+$/i.test(value.appId) || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(value.authDomain)) throw Error('The Firebase Web App configuration format is invalid.');
  return Object.fromEntries(allowed.filter(k => value[k]).map(k => [k, value[k]]));
}

export function parseHostedConfig(source) {
  if (source.length > 16384) throw Error('Unexpected configuration size.');
  const match = source.match(/^\s*(?:\/\/[^\n]*\n\s*)*export\s+const\s+firebaseConfig\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
  if (!match) throw Error('Unexpected hosted Firebase configuration format.');
  // Convert the known object-literal keys to JSON, then parse data only. Never eval remote JS.
  return validateConfig(JSON.parse(match[1].replace(/([{,]\s*)([A-Za-z][A-Za-z0-9]*)\s*:/g, '$1"$2":').replace(/,\s*}/g, '}')));
}

async function main() {
  const args = process.argv.slice(2);
  let config;
  if (args.length === 1 && args[0] === '--use-hosted') {
    const res = await fetch(configURL, { redirect: 'error', signal: AbortSignal.timeout(15000), cache: 'no-store' });
    if (!res.ok) throw Error(`Published configuration returned HTTP ${res.status}. Use --config with your own local Web App JSON instead.`);
    config = parseHostedConfig(await res.text());
  } else if (args.length === 2 && args[0] === '--config') {
    config = validateConfig(JSON.parse(readFileSync(args[1], 'utf8')));
  } else {
    throw Error('Usage: node scripts/preview-auth.mjs --use-hosted OR --config /path/to/firebase-web-config.json');
  }
  execFileSync(process.execPath, ['scripts/prepare-civilian-preview.mjs'], { cwd: root, stdio: 'inherit' });
  writeFileSync(new URL('../preview-public/firebase-config.js', import.meta.url), `export const firebaseConfig = ${JSON.stringify(config)};\n`);
  console.log('Firebase email/Google client enabled. Use http://localhost:4173 (or your configured PORT).');
  console.log('Google login may require localhost in Firebase Authorized domains; phone OTP and hosted account APIs remain disabled.');
  execFileSync(process.execPath, ['scripts/local-preview.mjs'], { cwd: root, stdio: 'inherit', env: { ...process.env, PREVIEW_PUBLIC_DIR: 'preview-public', PLACEMENTAI_CONTAINER: 'false' } });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => { console.error('Authentication preview could not start:', error.message); process.exitCode = 1; });
}
