import { RuleTester } from 'oxlint/plugins-dev';

import { noEmptySchemaStruct } from '../../../src/rules/effect/no-empty-schema-struct';
import { testRule } from '../../rule-tester';

const ruleName = 'no-empty-schema-struct';

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: 'ts' }, sourceType: 'module' } });

const schema = `import * as Schema from 'effect/Schema';`;

testRule(ruleName, noEmptySchemaStruct, {
  valid: `
    import * as S from 'effect/Schema'
    S.Struct({ id: S.String })
  `,
  invalid: `
    import * as S from 'effect/Schema'
    S.Struct({})
  `,
  messageId: 'emptyStruct',
});

tester.run(ruleName, noEmptySchemaStruct, {
  valid: [
    // Effect 3 `Struct(fields, ...records)`: the records validate the keys, so the empty field bag is intended.
    `${schema} Schema.Struct({}, Schema.Record({ key: Schema.String, value: Schema.Number }));`,
    `${schema} const values = Schema.Record({ key: Schema.String, value: Schema.Number }); Schema.Struct({}, values);`,
    `${schema} declare const records: ReadonlyArray<Schema.Schema.Any>; Schema.Struct({}, ...records);`,
    `${schema} declare const args: [{}]; Schema.Struct(...args);`,
    `${schema} Schema.Struct({ id: Schema.String });`,
    `${schema} declare const fields: Schema.Struct.Fields; Schema.Struct(fields);`,
    `import * as Schema from 'other-schema'; Schema.Struct({});`,
    `${schema} function make(Schema: { Struct: (fields: object) => unknown }) { return Schema.Struct({}); }`,
  ],
  invalid: [
    {
      code: `${schema} Schema.Struct({});`,
      errors: [{ messageId: 'emptyStruct', line: 1, column: 41, endLine: 1, endColumn: 58 }],
    },
    {
      code: `import { Schema } from 'effect'; Schema.Struct({});`,
      errors: [{ messageId: 'emptyStruct', line: 1, column: 33, endLine: 1, endColumn: 50 }],
    },
    {
      code: `import { Struct as Shape } from 'effect/Schema'; Shape({});`,
      errors: [{ messageId: 'emptyStruct', line: 1, column: 49, endLine: 1, endColumn: 58 }],
    },
  ],
});
