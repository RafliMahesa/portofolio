import { MeshStandardMaterial } from "three";

const matte = (options = {}) => new MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...options });

/** Colors that stay the same day and night are set here. The rest comes from the palettes below. */
export const createMaterials = () => ({
  ground: matte({ vertexColors: true }),
  tree: matte({ vertexColors: true, flatShading: true }),
  sea: matte({ roughness: 0.45 }),
  dark: matte({ roughness: 0.5 }),
  window: matte({ roughness: 0.4 }),
  accent: matte({ roughness: 0.45, color: "#e0452a" }),
  rail: matte({ roughness: 0.4 }),
  cloud: matte({ roughness: 1 }),
  mark: matte({ roughness: 0.28, metalness: 0.15 }),
  bird: matte({ side: 2 }),
  wall: matte({ color: "#f6f1e6" }),
  roof: matte({ color: "#c4503a" }),
  wood: matte({ color: "#8d6344" }),
  blue: matte({ color: "#3d86c6" }),
  sky: matte({ color: "#cfe3f3" }),
  yellow: matte({ color: "#f3bd3c" }),
  green: matte({ color: "#46a06a" }),
  skin: matte({ color: "#e9b58f" }),
  rock: matte({ color: "#8f8a84", flatShading: true }),
  snow: matte({ color: "#ffffff", flatShading: true }),
});

export type Materials = ReturnType<typeof createMaterials>;

const themed = ["sea", "dark", "window", "rail", "cloud", "mark", "bird"] as const;
type Palette = Record<(typeof themed)[number] | "sand" | "grass" | "forest", string>;

const day: Palette = {
  sea: "#3fa3d8", sand: "#f2dca4", grass: "#8ccb5e", forest: "#5aa14a",
  dark: "#26282c", window: "#4d7fa6", rail: "#6b7078", cloud: "#ffffff", mark: "#151516", bird: "#4b5563",
};
const night: Palette = {
  sea: "#1c5683", sand: "#a8956a", grass: "#4c8a4c", forest: "#336b42",
  dark: "#2c2f36", window: "#ffb489", rail: "#9aa0a8", cloud: "#8b97a8", mark: "#f3f2ef", bird: "#c9d3e0",
};

/** Colors every themed material and returns the palette for the ground. */
export function applyPalette(materials: Materials, dark: boolean) {
  const palette = dark ? night : day;
  for (const name of themed) materials[name].color.set(palette[name]);
  materials.window.emissive.set(dark ? "#ff9a62" : "#000000");
  materials.window.emissiveIntensity = dark ? 1.1 : 0;
  materials.accent.emissive.set("#e0452a");
  materials.accent.emissiveIntensity = dark ? 0.35 : 0;
  return palette;
}
