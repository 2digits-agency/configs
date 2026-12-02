/* oxlint-disable unicorn/no-null -- RuleTester requires null to assert that no fix is offered. */
/* eslint-disable unicorn/no-null -- RuleTester requires null to assert that no fix is offered. */
import { describe, it } from '@effect/vitest';
import { RuleTester } from 'oxlint/plugins-dev';

import { preferDataFirstCall } from '../../../src/rules/effect/prefer-data-first-call';

RuleTester.describe = describe;

RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: 'ts' }, sourceType: 'module' } });

const str = `import * as Str from 'effect/String';`;

function fixed(code: string, output: string | null) {
  return { code, output, errors: [{ messageId: 'dataFirst' }] };
}

tester.run('prefer-data-first-call', preferDataFirstCall, {
  valid: [
    `${str} Str.includes(text, 'x')`,
    // The data-last form passed on, not called at once.
    `${str} import * as Arr from 'effect/Array'; Arr.filter(lines, Str.includes('x'))`,
    `${str} text.pipe(Str.replace(/a/g, ''))`,
    // A call with the wrong number of arguments for either form is left alone.
    `${str} Str.includes('x')(a, b)`,
    `${str} Str.replace('a')(text)`,
    `${str} Str.includes()(text)`,
    `${str} Str.includes('x')(...rest)`,
    // APIs outside the table, other modules, and the global String.
    `${str} Str.split(',')(text)`,
    `import * as Schema from 'effect/Schema'; Schema.decodeUnknownSync(User)(input)`,
    `${str} String.raw(strings)(text)`,
    // Not an Effect file.
    `import * as Str from './str'; Str.includes('x')(text)`,
  ],
  invalid: [
    fixed(`${str} Str.includes('x')(text)`, `${str} Str.includes(text, 'x')`),
    fixed(`${str} Str.slice(0, max - 1)(text)`, `${str} Str.slice(text, 0, max - 1)`),
    fixed(`${str} Str.slice()(text)`, `${str} Str.slice(text)`),
    fixed(`${str} Str.replaceAll('__V__', pkg.version)(code)`, `${str} Str.replaceAll(code, '__V__', pkg.version)`),
    fixed(`${str} Str.replace(/=+$/u, '')(encode(x))`, `${str} Str.replace(encode(x), /=+$/u, '')`),
    fixed(`${str} Str.localeCompare(b, 'nl', opts)(a)`, `${str} Str.localeCompare(a, b, 'nl', opts)`),
    fixed(`${str} Str.startsWith('_')(signal.name)`, `${str} Str.startsWith(signal.name, '_')`),
    fixed(`${str} Str.endsWith('.ts')(files[i])`, `${str} Str.endsWith(files[i], '.ts')`),
    fixed(`${str} Str.includes('x')((a, b))`, `${str} Str.includes((a, b), 'x')`),
    fixed(
      `import { startsWith } from 'effect/String'; startsWith('_')(name)`,
      `import { startsWith } from 'effect/String'; startsWith(name, '_')`,
    ),
    fixed(
      `import { String as S } from 'effect'; S.padStart(2, '0')(hours)`,
      `import { String as S } from 'effect'; S.padStart(hours, 2, '0')`,
    ),
    // A comment would be lost.
    fixed(`${str} Str.includes('x' /* marker */)(text)`, null),
    // `read()` would run before `search()` once `self` comes first.
    {
      code: `${str} Str.includes(search())(read())`,
      output: null,
      errors: [
        {
          messageId: 'dataFirst',
          suggestions: [{ messageId: 'replace', output: `${str} Str.includes(read(), search())` }],
        },
      ],
    },
  ],
});
