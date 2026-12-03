#!/usr/bin/env node
// Runs the Playwright scripts of one area (or all areas) on Build 6 and/or Prototype.
// Usage: node tests/test-scripts/run.js --build=<build6|prototype|both> [--area=<functional|gui|usability|security|performance>]
// One run per build, sequential, never looped (CLAUDE.md §9). Results per build and area (R-04).
'use strict';
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const AREAS = ['functional', 'gui', 'usability', 'security', 'performance'];
const BUILDS = ['build6', 'prototype'];

function arg(name) {
  const hit = process.argv.slice(2).find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
}

const buildArg = arg('build');
const area = arg('area');

if (!buildArg || ![...BUILDS, 'both'].includes(buildArg)) {
  console.error('Missing or wrong --build. Use --build=build6, --build=prototype or --build=both.');
  process.exit(2);
}
if (area !== undefined && !AREAS.includes(area)) {
  console.error(`Wrong --area "${area}". Use one of: ${AREAS.join(', ')}.`);
  process.exit(2);
}

const root = path.resolve(__dirname, '..', '..');
const cli = path.join(root, 'node_modules', '@playwright', 'test', 'cli.js');
const target = area ? `tests/test-scripts/${area}/` : 'tests/test-scripts/';
const builds = buildArg === 'both' ? BUILDS : [buildArg];

let worst = 0;
for (const build of builds) {
  fs.mkdirSync(path.join(root, 'tests', 'test-runs', build, 'evidence'), { recursive: true });
  console.log(`\n=== ${area ?? 'all areas'} on ${build} ===`);
  const res = spawnSync(process.execPath, [cli, 'test', target], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, BUILD: build, AREA: area ?? 'all' },
  });
  const code = res.status ?? 1;
  console.log(`=== ${build}: exit code ${code} ===`);
  worst = Math.max(worst, code);
}
process.exit(worst);
