import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vite-plus/test';

import { presetUrl, runOxlint } from './oxlint';

const rulesDirectory = fileURLToPath(new URL('../skills/fixing-oxlint-errors/rules', import.meta.url));

const packageDirectory = fileURLToPath(new URL('..', import.meta.url));

interface Example {
  /**
   * Rule the example belongs to, as Oxlint reports it, such as `typescript(no-unsafe-call)`.
   */
  readonly code: string;
  readonly expect: 'fails' | 'passes';
  /**
   * Path of the example file, relative to the lint root.
   */
  readonly file: string;
  readonly source: string;
}

/**
 * The checked examples of every rule page: code blocks whose info string is `fails` or `passes`, optionally followed by
 * `file=<name>` for examples whose file name matters.
 */
function collectExamples(): Array<Example> {
  const examples: Array<Example> = [];

  for (const plugin of readdirSync(rulesDirectory)) {
    const pages = readdirSync(path.join(rulesDirectory, plugin));

    for (const page of pages) {
      const rule = page.replace(/\.md$/, '');

      const markdown = readFileSync(path.join(rulesDirectory, plugin, page), 'utf8');

      const blocks = markdown.matchAll(/^```(\w+) (fails|passes)(?: file=(\S+))?\n([\s\S]*?)^```$/gm);

      let index = 0;

      for (const [, extension, expectation, name, source = ''] of blocks) {
        index += 1;

        examples.push({
          code: `${plugin}(${rule})`,
          expect: expectation === 'fails' ? 'fails' : 'passes',
          file: path.join(plugin, rule, String(index), name ?? `example.${extension}`),
          source,
        });
      }
    }
  }

  return examples;
}

const examples = collectExamples();

const reports = new Map<string, Array<string>>();

// Inside the package, so the examples resolve its `effect` and `vitest` installs.
const directory = mkdtempSync(path.join(packageDirectory, 'skill-examples-'));

describe('fixing-oxlint-errors examples', () => {
  beforeAll(() => {
    writeFileSync(
      path.join(directory, 'oxlint.config.mjs'),
      `import twoDigits from '${presetUrl}';\nexport default twoDigits({ ts: true, vitest: true });\n`,
    );

    writeFileSync(
      path.join(directory, 'tsconfig.json'),
      JSON.stringify({ extends: '../tsconfig.json', include: ['**/*.ts'] }),
    );

    for (const example of examples) {
      mkdirSync(path.join(directory, path.dirname(example.file)), { recursive: true });

      writeFileSync(path.join(directory, example.file), example.source);
    }

    const { output } = runOxlint(directory, '--format=json', '.');

    const { diagnostics } = JSON.parse(output.slice(output.indexOf('{'))) as {
      diagnostics: Array<{ code?: string; filename: string }>;
    };

    for (const { code = 'unknown', filename } of diagnostics) {
      reports.set(filename, [...(reports.get(filename) ?? []), code]);
    }
  });

  afterAll(() => {
    rmSync(directory, { recursive: true, force: true });
  });

  it('has examples', () => {
    expect(examples.length).toBeGreaterThan(0);
  });

  it.for(examples.filter((example) => example.expect === 'fails'))('$file reports $code', (example) => {
    expect(reports.get(example.file)).toContain(example.code);
  });

  it.for(examples.filter((example) => example.expect === 'passes'))('$file passes', (example) => {
    expect(reports.get(example.file)).toBeUndefined();
  });
});
