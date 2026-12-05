import { Title } from '@solidjs/meta';
import { createEffect, createMemo, createSignal, onSettled } from "solid-js";
import { generateQRCode, PixelData } from 'sqrlib';

const pixelPalette = [
  '#FFFFFF', // Light pixel
  '#000000', // Dark pixel
  '#ffafaf', // Light pattern pixel
  '#a60000', // Dark pattern pixel
  '#ff8fff', // Light format pixel
  '#800080', // Dark format pixel
  '#776dff', // Light version pixel
  '#0d00c2', // Dark version pixel
  '#cccccc'  // Unset pixel (gray)
];

function drawToCanvas(qrCode: any, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const size = qrCode.size;
  const scale = 10; // Scale factor for better visibility
  canvas.width = size * scale;
  canvas.height = size * scale;

  console.log(`Drawing QR Code of size ${size}x${size} on canvas.`);

  for (let i = 0; i < size*size; i++) {
      const x = i % size;
      const y = Math.floor(i / size);
      ctx.fillStyle = pixelPalette[qrCode.matrix[i] as number] || '#FF00FF'; // Fallback to magenta for unexpected values
      ctx.fillRect(x * scale, y * scale, scale, scale);
  }

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, canvas.width, canvas.height);
}

export default function Home() {
  const [version, setVersion] = createSignal(7);
  const text = "Hello there! Welcome to sqr-web, QR gen.";
  const qrCode = createMemo(() => generateQRCode(text.slice(0, version()), { errorCorrectionLevel: 'M', binary: false }));
  let canvas!: HTMLCanvasElement;
  let slider!: HTMLInputElement;

  onSettled(() => {
    // Setup Canvas
    drawToCanvas(qrCode(), canvas);

    // Setup Slider
    slider.addEventListener('input', () => {
      setVersion(parseInt(slider.value));
    });
  });

  // Redraw QR Code whenever the version changes
  createEffect(
    () => qrCode(),
    (value) => drawToCanvas(value, canvas),
  );

  return (
    <main>
      <Title>sqr - 2D Code generator</Title>
      <canvas ref={canvas} id="qrCanvas" class="logo" />
      <h1>Hello there!</h1>
      <p>
        <strong>sqr</strong> is currently under construction!
      </p>
      <input type="range" min="1" max="40" value="7" ref={slider} /> <p>Version: {version()}</p>
      <p>
        In the meantime, you might want to take a look at <a
          href="https://v2.solidjs.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SolidJS 2
        </a>.
      </p>
    </main>
  );
}
