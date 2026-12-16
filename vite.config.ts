import { defineConfig } from 'vite-plus';

const sharedConfigs = ['build:configs'];

// Resolve at runtime so `vp run` can build the config packages before Vite imports them.
const loadingTasks = process.argv[2] === 'run';

const lint = loadingTasks
  ? undefined
  : ((await import(import.meta.resolve('./oxlint.config.ts'))) as typeof import('./oxlint.config'));

const fmt = loadingTasks
  ? undefined
  : ((await import(import.meta.resolve('./oxfmt.config.ts'))) as typeof import('./oxfmt.config'));

export default defineConfig({
  lint: lint?.default,
  fmt: fmt?.default,
  run: {
    bail: false,
    tasks: {
      // Build the root's shared configs once, even when several checks need them.
      'build:configs': 'vp run --cache -F @2digits/config-monorepo^... build',
      'build:workspace': {
        dependsOn: sharedConfigs,
        command: "vp run --cache -F './packages/*' -F '!@2digits/config-monorepo^...' build",
      },
      verify: {
        dependsOn: ['quality', 'types:workspace', 'test:workspace', 'lint:eslint', 'lint:pkg', 'knip'],
        command: [],
      },
      quality: { dependsOn: sharedConfigs, command: 'vp check --continue-on-error' },
      'types:workspace': {
        dependsOn: ['build:workspace'],
        command: ['tsrs --noEmit', "vp run --cache -F './packages/*' types"],
      },
      'test:workspace': {
        dependsOn: ['build:workspace'],
        command: "vp run -F './packages/*' test",
        cache: false,
      },
      knip: { dependsOn: sharedConfigs, command: 'knip' },

      'lint:all': { dependsOn: ['lint:eslint', 'lint:oxlint', 'lint:pkg'], command: [] },
      'lint:eslint': { dependsOn: ['lint:root'], command: "vp run --cache -F './packages/*' lint" },
      'lint:root': { dependsOn: sharedConfigs, command: 'eslint .' },
      'lint:oxlint': { dependsOn: sharedConfigs, command: 'vp lint' },
      'lint:pkg': 'manypkg check',

      'lint:fix': {
        dependsOn: ['lint:root:fix'],
        command: ["vp run -F './packages/*' lint:fix", 'vp run lint:pkg:fix'],
        cache: false,
      },
      'lint:root:fix': { dependsOn: sharedConfigs, command: 'eslint . --fix', cache: false },
      'lint:oxlint:fix': { dependsOn: sharedConfigs, command: 'vp lint --fix', cache: false },
      'lint:pkg:fix': { command: 'manypkg fix', cache: false },
      'format:fix': { dependsOn: sharedConfigs, command: 'vp fmt', cache: false },

      // The inspector needs the built modules, not the tarballs validated by CI.
      docs: ['vp run -F @2digits/eslint-config... build --no-attw --no-publint', 'vp run @2digits/eslint-config#docs'],
      'docs:dev': { dependsOn: sharedConfigs, command: 'vp run @2digits/eslint-config#docs:dev', cache: false },
    },
  },
  test: {
    projects: ['./packages/*/vite.config.ts'],
  },
});
