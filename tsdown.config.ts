import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  hash: false,
  fixedExtension: false,
  sourcemap: true,
  clean: true,
  outDir: 'dist',
  target: 'es2022'
});
