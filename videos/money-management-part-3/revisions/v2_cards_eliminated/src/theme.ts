/**
 * ANYMYN Design Tokens — Money Management Skills Part 3: The Emergency Buffer Vault
 * Signature Unified Ivory Grid Studio Palette & Typography Hierarchy
 */

export const THEME = {
  colors: {
    // Unified Ivory Grid Studio Environment
    bgWall: '#F3EFE5',
    bgWallIlluminated: '#FAF7F0',
    bgFloor: '#E9DFC9',
    bgFloorSubtle: '#F0ECE1',

    // Core Typography Colors
    textPrimary: '#241F19',
    textSecondary: '#756A5B',
    textMuted: '#9B9080',

    // Pillar 1: Needs (50%) — Architectural Sandstone & Slate
    needsSlate: '#3D362E',
    needsWarm: '#7C7061',
    needsBg: '#ECE5D6',

    // Pillar 2: Wants (30%) — Luminous Sapphire-Teal Crystal
    wantsTeal: '#1B6B82',
    wantsTealBright: '#2A8CA8',
    wantsBg: '#E4F3F7',

    // Pillar 3: Emergency Buffer Vault & Future You (20%) — Radiant Brass, Gold & Deep Emerald
    accentGold: '#C58A35',
    accentGoldLight: '#F3D28B',
    accentGoldDark: '#8F5E1B',
    accentEmerald: '#16845F',
    accentEmeraldLight: '#D8F1E5',
    brassGold: '#D4AF37',
    brassGoldDark: '#997A15',
    hydraulicBlue: '#2563EB',
    hydraulicBlueLight: '#DBEAFE',

    // Danger & Penalty States (Unbuffered debt & distress sales)
    accentCrimson: '#9E2A2B',
    accentCrimsonLight: '#FBEAEA',
    ironDark: '#2D3139',
    ironMetallic: '#4B5563',
    accentAmber: '#D97706',
    accentAmberLight: '#FEF3C7',

    // Plinth & Material Colors
    plinthStone: '#EFEAE0',
    plinthStoneDark: '#E3D9C9',
    plinthBorder: 'rgba(117, 106, 91, 0.25)',

    // Architectural Grid Lines
    gridLine: 'rgba(117, 106, 91, 0.09)',
    gridLineHorizon: 'rgba(117, 106, 91, 0.14)',

    // Shadows & Glass
    shadowContact: 'rgba(80, 68, 52, 0.22)',
    shadowAmbient: 'rgba(50, 42, 30, 0.12)',
  },

  typography: {
    fontSerif: '"Cinzel", "Playfair Display", "Times New Roman", serif',
    fontSans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  },

  layout: {
    width: 1080,
    height: 1920,
    safeArea: {
      top: 150,
      bottom: 160,
      horizontal: 70,
    },
    defaultHorizonY: 850,
  },

  timing: {
    fps: 30,
    totalFrames: 1650, // 55.000s master timing locked to Buster voiceover
  },
};
