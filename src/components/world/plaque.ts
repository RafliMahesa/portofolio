import { CanvasTexture, SRGBColorSpace } from "three";
import type { Place } from "./landmarks";

const HEIGHT = 160;
const PADDING = 0.16;

function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

/** Paints a sign: the logo on its own background where there is one, otherwise the text in white on black. */
export function plaqueTexture(aspect: number, text: string, logo?: Place["logo"]) {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = [Math.round(HEIGHT * aspect), HEIGHT];
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const context = canvas.getContext("2d");
  if (!context) return texture;

  const { width, height } = canvas;
  const room = { width: width - height * PADDING * 2, height: height * (1 - PADDING * 2) };
  context.fillStyle = logo && !logo.tile ? "#ffffff" : "#111111";
  context.fillRect(0, 0, width, height);

  async function paint(context: CanvasRenderingContext2D) {
    const image = logo ? await loadImage(logo.src).catch(() => null) : null;
    if (image) {
      const scale = Math.min(room.width / image.width, room.height / image.height);
      const [w, h] = [image.width * scale, image.height * scale];
      context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
    } else {
      const font = (size: number) => `500 ${size}px ${getComputedStyle(document.body).fontFamily}`;
      // Not fonts.load(): it fails where the fallback font (Arial) is missing, as on Android, and the sign stays blank.
      await document.fonts.ready;
      context.font = font(100);
      context.font = font(Math.min((room.width / context.measureText(text).width) * 100, room.height));
      context.fillStyle = logo && !logo.tile ? "#111111" : "#ffffff";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, width / 2, height * 0.54);
    }
    texture.needsUpdate = true;
  }
  void paint(context);
  return texture;
}
