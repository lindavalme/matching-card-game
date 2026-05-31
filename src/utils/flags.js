export async function getCustomColorsEnabled() {
  try {
    return import.meta.env.VITE_CUSTOM_COLORS_ENABLED === 'true';
  } catch {
    return false;
  }
}

export const DARK_MODE_ENABLED = import.meta.env.VITE_DARK_MODE_ENABLED === 'true';
