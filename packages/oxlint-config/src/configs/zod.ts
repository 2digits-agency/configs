import type { FlatConfigItem } from 'oxlint-flat-config';

import type { OptionsOverrides } from '../types';

export function zod(options: OptionsOverrides = {}): Array<FlatConfigItem> {
  const { overrides = {} } = options;

  return [
    {
      name: '2digits:zod',
      jsPlugins: [
        {
          name: 'zod',
          specifier: import.meta.resolve('eslint-plugin-zod'),
        },
      ],
      rules: {
        'zod/array-style': ['error', { style: 'function' }],
        'zod/consistent-import': ['error', { syntax: 'namespace' }],
        'zod/consistent-schema-output-type-style': ['error', { style: 'infer' }],
        'zod/consistent-schema-var-name': ['warn', { after: 'Schema' }],
        'zod/no-any-schema': 'error',
        'zod/no-coerce-boolean': 'error',
        'zod/no-conflicting-checks': [
          'error',
          { checkConfusingCases: true, checkImpossibleCases: true, checkInapplicableChecks: true },
        ],
        'zod/no-duplicate-schema-methods': 'error',
        'zod/no-duplicate-union-members': 'error',
        'zod/no-dynamic-schema-value': 'error',
        'zod/no-empty-custom-schema': 'error',
        'zod/no-function-scoped-schema': 'error',
        'zod/no-native-enum': 'error',
        'zod/no-number-schema-with-finite': 'error',
        'zod/no-number-schema-with-int': 'error',
        'zod/no-number-schema-with-is-finite': 'error',
        'zod/no-number-schema-with-is-int': 'error',
        'zod/no-number-schema-with-safe': 'error',
        'zod/no-number-schema-with-step': 'error',
        'zod/no-optional-and-default-together': ['warn', { preferredMethod: 'default' }],
        'zod/no-promise-schema': 'error',
        'zod/no-reshape-on-refined-object': 'error',
        'zod/no-schema-with-is-nullable': 'error',
        'zod/no-schema-with-is-optional': 'error',
        'zod/no-throw-in-refine': 'error',
        'zod/no-transform-in-record-key': 'error',
        'zod/no-unnecessary-readonly': 'error',
        'zod/prefer-enum-over-literal-union': 'error',
        'zod/prefer-loose-object': 'error',
        'zod/prefer-map-set-size-over-min-max': 'error',
        'zod/prefer-meta': 'error',
        'zod/prefer-meta-last': 'error',
        'zod/prefer-nullish': 'error',
        'zod/prefer-strict-object': 'error',
        'zod/prefer-string-length-over-min-max': 'error',
        'zod/prefer-string-schema-with-trim': 'error',
        'zod/prefer-top-level-string-formats': 'error',
        'zod/prefer-trim-before-string-length-checks': 'error',
        'zod/prefer-tuple-over-array-length': 'error',
        'zod/prefer-validate': 'error',
        'zod/require-brand-type-parameter': 'error',
        'zod/require-error-message': 'error',
        'zod/schema-error-property-style': [
          'error',
          { selector: 'Literal,TemplateLiteral', example: `"This is an error message"` },
        ],

        'zod/consistent-import-source': undefined,
        'zod/consistent-object-property-key-style': undefined,
        'zod/consistent-object-schema-type': undefined,
        'zod/no-unknown-schema': undefined,
        'zod/union-intersection-style': undefined,

        ...overrides,
      },
    },
  ];
}
