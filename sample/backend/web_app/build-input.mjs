// Package the sample for file:// without changing the regular Vite/Capacitor build.
import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const result = await build({
  configFile: false,
  resolve: { alias: { '@protobufjs/inquire': resolve('src/shims/protobuf-inquire.cjs') } },
  build: {
    write: false, minify: true, cssCodeSplit: false,
    rolldownOptions: {
      input: resolve('src/inputSample.tsx'),
      output: { format: 'iife', codeSplitting: false },
    },
  },
});
const chunks = result.output.filter(item => item.type === 'chunk');
const styles = result.output.filter(item => item.fileName.endsWith('.css'));
if (chunks.length !== 1 || styles.length !== 1) throw Error('Expected one script and one stylesheet');
const template = await readFile('input.html', 'utf8');
const html = template
  .replace('</head>', () => '<style>' + styles[0].source + '</style></head>')
  .replace(/<script type="module"[^>]+><\/script>/,
    () => '<script>' + chunks[0].code.replace(/<\/script/gi, '<\\/script') + '</script>');
await mkdir('dist', {recursive: true});
await writeFile('dist/LinguaSign.html', html);
console.log('Built dist/LinguaSign.html');
