// lint-staged.config.js
export default {
  '**/*.ts?(x)': () => ['eslint .', 'tsc -b'],
}
