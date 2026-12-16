import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { format as formatOxfmt } from 'oxfmt';
import { format as formatPrettier } from 'prettier';
import { describe, it } from 'vite-plus/test';

import prettierConfig from '@2digits/prettier-config';

import { twoDigits } from '../src';
import { type FixtureCase, formatFixture, getSnapshotPath, snapshotJson } from './helpers';

const testDir = path.dirname(fileURLToPath(import.meta.url));

const fixtureCases: Array<FixtureCase> = [
  { name: 'typescript-basics', fileName: 'input.ts', expectation: 'match' },
  { name: 'import-order', fileName: 'input.ts', expectation: 'match' },
  { name: 'tailwind-tsx', fileName: 'input.tsx', expectation: 'match' },
  { name: 'multiline-jsx', fileName: 'input.tsx', expectation: 'match' },
  { name: 'jsdoc', fileName: 'input.ts', expectation: 'known-difference', reason: 'Oxfmt has better jsdoc support.' },
  { name: 'embedded-language', fileName: 'input.ts', expectation: 'match' },
  {
    name: 'operator-position',
    fileName: 'input.ts',
    expectation: 'known-difference',
    reason: 'Oxfmt does not support Prettier experimentalOperatorPosition=start yet.',
  },
  { name: 'import-attributes', fileName: 'input.ts', expectation: 'match' },
];

const matchingFixtureCases = fixtureCases.filter((fixture) => fixture.expectation === 'match');

const knownDifferenceFixtureCases = fixtureCases.filter((fixture) => fixture.expectation === 'known-difference');

async function readFixture(fixture: FixtureCase): Promise<string> {
  return fs.readFile(path.join(testDir, 'fixtures', fixture.name, fixture.fileName), 'utf8');
}

describe('formatted output snapshots', () => {
  it.for(fixtureCases)('$name', { timeout: 30_000 }, async (fixture, { expect }) => {
    const outputs = await formatFixture(await readFixture(fixture), fixture);

    await expect(snapshotJson(outputs)).toMatchFileSnapshot(getSnapshotPath(testDir, fixture.name));
  });
});

describe('import sorting', () => {
  it('sorts type imports before value imports from the same external module', async ({ expect }) => {
    const valueImport = "import { parse } from 'yaml';";

    const typeImport = "import type { Document } from 'yaml';";

    await expect(formatOxfmt('input.ts', `${valueImport}\n${typeImport}\n`, twoDigits)).resolves.toMatchObject({
      code: `${typeImport}\n${valueImport}\n`,
      errors: [],
    });
  });
});

describe('idempotence', () => {
  it.for(fixtureCases)('$name', async (fixture, { expect }) => {
    const outputs = await formatFixture(await readFixture(fixture), fixture);

    await expect(
      formatPrettier(outputs.prettier, {
        ...prettierConfig,
        filepath: path.join(fixture.name, fixture.fileName),
      }),
    ).resolves.toBe(outputs.prettier);

    await expect(
      formatOxfmt(path.join(fixture.name, fixture.fileName), outputs.oxfmt, twoDigits),
    ).resolves.toMatchObject({
      code: outputs.oxfmt,
      errors: [],
    });
  });
});

describe('prettier parity', () => {
  it.for(matchingFixtureCases)('$name matches prettier', async (fixture, { expect }) => {
    const outputs = await formatFixture(await readFixture(fixture), fixture);

    expect(outputs.oxfmt).toBe(outputs.prettier);
  });

  it.for(knownDifferenceFixtureCases)('$name differs from prettier', async (fixture, { expect }) => {
    const outputs = await formatFixture(await readFixture(fixture), fixture);

    expect(fixture.reason).toBeDefined();

    expect(outputs.oxfmt).not.toBe(outputs.prettier);
  });
});
