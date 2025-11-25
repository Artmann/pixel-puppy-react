import { defineConfig } from 'rolldown'

export default defineConfig({
  input: 'src/index.ts',
  output: [
    {
      format: 'esm',
      file: 'dist/index.mjs'
    },
    {
      format: 'cjs',
      file: 'dist/index.cjs'
    }
  ],
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'react/jsx-dev-runtime',
    '@pixel-puppy/javascript'
  ]
})
