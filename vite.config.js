import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {viteSingleFile} from 'vite-plugin-singlefile';
// `npm run build` makes the website, with files a browser can keep.
// `npm run build:single` makes one self-contained dist-single/index.html that opens with a double-click.
export default defineConfig(({mode}) => mode === 'single' ? {plugins: [react(), viteSingleFile()], build: {outDir: 'dist-single'}} : {plugins: [react()], build: {chunkSizeWarningLimit: 700, rolldownOptions: {output: {codeSplitting: {groups: [{name: 'vendor', test: /node_modules/}, {name: 'lessons', test: /src[\\/]lessons/}]}}}}});
