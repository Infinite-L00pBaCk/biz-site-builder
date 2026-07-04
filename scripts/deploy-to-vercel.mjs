#!/usr/bin/env node
import { createHash } from 'crypto';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
const API = 'https://api.vercel.com';

if (!VERCEL_TOKEN) {
  console.error('❌ VERCEL_TOKEN not set. Run: bash scripts/setup.sh');
  process.exit(1);
}

export function slugify(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 52);
}

function collectFiles(dir, base = dir) {
  const result = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = relative(base, full);
    if (statSync(full).isDirectory()) {
      result.push(...collectFiles(full, base));
    } else {
      const buf = readFileSync(full);
      const sha = createHash('sha1').update(buf).digest('hex');
      result.push({ file: rel.replace(/\\/g, '/'), sha, size: buf.length, buf });
    }
  }
  return result;
}

async function vFetch(path, opts = {}) {
  const res = await fetch(`${API}${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${VERCEL_TOKEN}`,
      'Content-Type': 'application/json',
      ...opts.headers
    }
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Vercel ${res.status}: ${txt}`);
  }
  return res.json();
}

async function uploadFile(buf, sha) {
  const res = await fetch(`${API}/v2/files`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${VERCEL_TOKEN}`,
      'Content-Type': 'application/octet-stream',
      'x-vercel-digest': sha,
      'x-vercel-size': String(buf.length)
    },
    body: buf
  });
  if (res.status !== 200 && res.status !== 409) {
    throw new Error(`File upload failed: ${res.status}`);
  }
}

export async function deploy(directory, projectName) {
  const files = collectFiles(directory);
  console.log(`📦 Uploading ${files.length} files...`);
  for (const f of files) await uploadFile(f.buf, f.sha);

  const slug = slugify(projectName);
  console.log(`🚀 Creating deployment for project: ${slug}`);

  const deployment = await vFetch('/v13/deployments', {
    method: 'POST',
    body: JSON.stringify({
      name: slug,
      files: files.map(({ file, sha, size }) => ({ file, sha, size })),
      target: 'production',
      projectSettings: { framework: null }
    })
  });

  let { id, status, url } = deployment;
  console.log('⏳ Waiting for deployment...');

  while (status !== 'READY' && status !== 'ERROR') {
    await new Promise(r => setTimeout(r, 2500));
    const d = await vFetch(`/v13/deployments/${id}`);
    status = d.status;
    url = d.url;
  }

  if (status === 'ERROR') throw new Error('Deployment failed — check Vercel dashboard');
  return `https://${url}`;
}

// CLI
const [,, directory, projectName] = process.argv;
if (!directory || !projectName) {
  console.log('Usage: node deploy-to-vercel.mjs <directory> "<project-name>"');
  console.log('Example: node deploy-to-vercel.mjs ./output "Acme Plumbing"');
  process.exit(0);
}

deploy(directory, projectName)
  .then(url => console.log(`✅ Deployed: ${url}`))
  .catch(err => { console.error('❌', err.message); process.exit(1); });
