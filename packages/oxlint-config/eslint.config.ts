import { twoDigits } from '@2digits/eslint-config';

export default twoDigits({
  ts: { tsconfigRootDir: import.meta.dirname },
  // The skill's rule examples fail on purpose; test/skill-examples.spec.ts lints them with Oxlint.
  ignores: { ignores: ['**/fixtures/**', 'skills/fixing-oxlint-errors/rules/**'] },
});
