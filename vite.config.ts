import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'terser',
    modulePreload: false,
    terserOptions: {
      ecma: 2020,
      module: true,
      compress: { passes: 3, unsafe_arrows: true },
      mangle: { properties: { regex: /^_[a-z]/ } },
      format: { comments: false },
    },
    lib: {
      entry: 'src/powerweave-card.ts',
      formats: ['es'],
    },
    rollupOptions: {
      output: {
        entryFileNames: 'powerweave-card.js',
        chunkFileNames: 'powerweave-[name]-[hash].js',
      },
    },
  },
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.test.ts'],
  },
});
