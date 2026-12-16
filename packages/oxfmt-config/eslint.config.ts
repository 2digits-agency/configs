import { twoDigits } from '@2digits/eslint-config';

export default twoDigits({
  ts: { tsconfigRootDir: import.meta.dirname },
  vitest: { vitestImports: ['vite-plus/test'] },
  ignores: { ignores: ['**/fixtures/**'] },
});
