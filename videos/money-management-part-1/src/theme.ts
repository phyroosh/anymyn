/**
 * ANYMYN Design Tokens — Money Management Skills Part 1: Pay Yourself First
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

    // Premium Accents
    accentGold: '#C58A35',
    accentGoldLight: '#F3D28B',
    accentGoldDark: '#8F5E1B',
    accentEmerald: '#16845F',
    accentEmeraldLight: '#D8F1E5',
    accentCrimson: '#9E2A2B',
    accentCrimsonLight: '#FBEAEA',
    accentTerracotta: '#D97706',

    // Plinth & Material Colors
    plinthStone: '#EFEAE0',
    plinthStoneDark: '#E3D9C9',
    plinthBorder: 'rgba(117, 106, 91, 0.25)',
    taupeExpense: '#8C7E6C',
    taupeExpenseDark: '#6E6150',

    // Architectural Grid Lines
    gridLine: 'rgba(117, 106, 91, 0.09)',
    gridLineHorizon: 'rgba(117, 106, 91, 0.14)',

    // Shadows & Illumination
    shadowContact: 'rgba(80, 68, 52, 0.22)',
    shadowAmbient: 'rgba(50, 42, 30, 0.12)',
    glassVaultBorder: 'rgba(255, 255, 255, 0.72)',
    glassVaultBg: 'rgba(255, 255, 255, 0.55)',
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
    totalFrames: 2085, // 69.500s exact master timing
  },
};
