import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { buildSync } from 'esbuild';

for (const directory of ['assets/fonts', 'assets/lel', 'renders']) {
  mkdirSync(directory, { recursive: true });
}

buildSync({
  entryPoints: ['node_modules/three/build/three.module.js'],
  bundle: true, minify: true, globalName: 'THREE', outfile: 'assets/three.min.js'
});
copyFileSync('node_modules/gsap/dist/gsap.min.js', 'assets/gsap.min.js');
const fonts = {
  'Poppins-Regular': 'poppins/files/poppins-latin-400-normal',
  'Poppins-SemiBold': 'poppins/files/poppins-latin-600-normal',
  'Barlow': 'barlow-condensed/files/barlow-condensed-latin-800-italic'
};
for (const [name, source] of Object.entries(fonts)) {
  copyFileSync(`node_modules/@fontsource/${source}.woff2`, `assets/fonts/${name}.woff2`);
}

function example(filename, input, ...options) {
  const output = `assets/${filename}`;
  if (existsSync(output)) return;
  execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-n', '-f', 'lavfi', '-i', input, ...options, output], { stdio: 'inherit' });
}

const covers = ['municipales.jpg', 'tool.jpeg', 'jour.jpg', 'livrechimie.jpg', 'journee.jpg',
  'test.jpg', 'pisa.jpg', 'edito.jpeg', 'eau.jpeg', 'scope.png', 'livre.png'];
const palette = ['f55b01', '7659ea', 'ecb742', 'fe8b47', '00c6ba'];
for (const [index, cover] of covers.entries()) {
  const colour = palette[index % palette.length];
  const centre = 1040 + (index % 4) * 55;
  example(`lel/${cover}`, `gradients=s=1920x1080:type=radial:x0=${centre}:y0=445:x1=1830:y1=540:c0=0x${colour}:c1=0x21043d:seed=27`, '-frames:v', '1');
}
example('cosmos.jpg', 'color=c=0x17022e:s=1920x1080', '-frames:v', '1');
example('astre.png', 'gradients=s=640x640:type=radial:c0=0xff8937:c1=0x21043d00:x0=320:y0=320:x1=640:y1=320:seed=27', '-frames:v', '1');
if (!existsSync('assets/lel/logo.svg')) {
  writeFileSync('assets/lel/logo.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="318" height="139"><text x="159" y="91" fill="white" font-family="sans-serif" font-size="64" text-anchor="middle">DÉMO</text></svg>');
}

for (const [name, type, colour] of [['humaine', 'radial', 'fe8b47'], ['fusion', 'spiral', 'f55b01'], ['orbite', 'linear', 'ecb742']]) {
  const input = `gradients=s=1280x720:r=30:d=5:type=${type}:c0=0x${colour}:c1=0x21043d:x0=640:y0=330:x1=1260:y1=690:seed=27:speed=0.25`;
  example(`${name}-muet.mp4`, input, '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast');
  if (name !== 'humaine') example(name === 'orbite' ? 'orbite-fin.jpg' : 'coeur.jpg', input, '-ss', '4.96', '-frames:v', '1');
}
example('mix.wav', 'anullsrc=r=48000:cl=stereo', '-t', '90', '-c:a', 'pcm_s16le');
