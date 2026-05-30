export async function getCustomColorsEnabled() {
  try {
    return import.meta.env.VITE_CUSTOM_COLORS_ENABLED === 'true';
  } catch {
    return false;
  }
}
