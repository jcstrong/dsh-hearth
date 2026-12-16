#!/usr/bin/env node
// Generates DSH Plugin Market format-1 index.json at repository root from package.json,
// locale/*.json, icon.svg, and SemVer git tags (vX.Y.Z).
// Usage:
//   node scripts/update-market-index.mjs          # Git-sourced versions from v* tags
//   node scripts/update-market-index.mjs --npm    # Mark versions as npm-sourced (after npm publish)

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const useNpm = process.argv.includes('--npm');

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
}

function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
}

const pkg = readJson('package.json');
const en = readJson('locale/en.json');
const zh = readJson('locale/zh.json');

const repoUrlRaw = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url || '';
const repoUrl = repoUrlRaw.replace(/\.git$/i, '').replace(/\/+$/, '');
if (!/^https:\/\/[^/]+\/[^/]+\/[^/]+/.test(repoUrl)) {
  throw new Error(`Invalid repository URL in package.json: ${repoUrlRaw}`);
}

const iconBuf = fs.readFileSync(path.join(root, 'icon.svg'));
if (iconBuf.length > 32 * 1024) {
  throw new Error(`icon.svg exceeds 32 KiB inline limit (${iconBuf.length} bytes)`);
}
const iconDataUrl = `data:image/svg+xml;base64,${iconBuf.toString('base64')}`;

const SEMVER_TAG = /^v?((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)$/;
const tagsRaw = git('tag', '--list', '--sort=-v:refname');
const tags = tagsRaw ? tagsRaw.split(/\r?\n/).filter(Boolean) : [];

const versions = [];
const seen = new Set();

// In --npm mode a version is listed from the registry only once the registry really has it; until
// then it falls back to its pinned Git commit, so the index never offers a version that cannot install.
// A registry-sourced version must carry the registry publish time, not the tag commit time.
let npmTimes = null;
if (useNpm) {
  try {
    const doc = JSON.parse(execFileSync('npm', ['view', pkg.name, 'time', '--json'], { cwd: root, encoding: 'utf8' }));
    if (doc && typeof doc === 'object') npmTimes = doc;
  } catch {
    npmTimes = null;
  }
}

for (const tag of tags) {
  const m = SEMVER_TAG.exec(tag);
  if (!m) continue;
  const version = m[1];
  if (seen.has(version)) continue;
  seen.add(version);

  const commit = git('rev-list', '-n', '1', tag);
  const ts = Number(git('show', '-s', '--format=%ct', `${tag}^{commit}`));
  const published = Boolean(useNpm && npmTimes && typeof npmTimes[version] === 'string');
  const npmTs = published && Number.isFinite(Date.parse(npmTimes[version]))
    ? Math.floor(Date.parse(npmTimes[version]) / 1000)
    : null;
  let tagEngines = pkg.engines?.dsh;
  try {
    const tagPkg = JSON.parse(git('show', `${tag}:package.json`));
    tagEngines = tagPkg.engines?.dsh;
  } catch {
    // Fall back to current package.json
  }

  versions.push({
    version,
    publishTimestamp: published && npmTs ? npmTs : ts,
    source: published
      ? { type: 'npm' }
      : {
          type: 'git',
          url: repoUrl,
          commit,
        },
    ...(tagEngines ? { engines: { dsh: tagEngines } } : {}),
  });
}

if (versions.length === 0) {
  throw new Error('No SemVer git tags found (expected tag like v0.1.0). Create a tag first.');
}

const indexDoc = {
  format: 1,
  title: {
    en: 'DSH Hearth Plugin Index',
    zh: 'DSH Hearth 插件索引',
  },
  description: {
    en: 'Official plugin market index for dsh-hearth (Hearth Bento home screen for DeepSeek Harness).',
    zh: 'dsh-hearth（DeepSeek Harness 横向 Bento 主屏插件）官方插件索引。',
  },
  metadata: {
    categories: {
      workspace: {
        title: { en: 'Workspace & Dashboard', zh: '主屏与工作台' },
      },
    },
    labels: {
      ui: { title: { en: 'UI Panel', zh: '界面面板' } },
      widgets: { title: { en: 'Widgets', zh: '实时组件' } },
      notifications: { title: { en: 'Notifications', zh: '通知推送' } },
      'agent-watch': { title: { en: 'Agent Watch', zh: 'Agent 值守' } },
    },
  },
  plugins: [
    {
      name: pkg.name,
      title: {
        en: en.meta.title,
        zh: zh.meta.title,
      },
      description: {
        en: en.meta.description,
        zh: zh.meta.description,
      },
      icon: iconDataUrl,
      author: typeof pkg.author === 'string' ? pkg.author : pkg.author?.name || 'jcstrong',
      homepage: pkg.homepage || `${repoUrl}#readme`,
      repository: {
        url: repoUrl,
      },
      metadata: {
        category: 'workspace',
        keywords: Array.isArray(pkg.keywords) ? pkg.keywords : [],
        labels: ['ui', 'widgets', 'notifications', 'agent-watch'],
      },
      versions,
    },
  ],
};

const outPath = path.join(root, 'index.json');
fs.writeFileSync(outPath, `${JSON.stringify(indexDoc, null, 2)}\n`, 'utf8');
console.log(`Wrote ${outPath} with ${versions.length} version(s): ${versions.map((v) => v.version).join(', ')}`);
