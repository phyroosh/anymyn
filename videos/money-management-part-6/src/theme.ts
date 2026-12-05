/**
 * ANYMYN Design Tokens — Money Management Skills Part 6: The Debt Anchor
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

    // Golden Returns & Wealth Multipliers
    accentGold: '#C58A35',
    accentGoldLight: '#F3D28B',
    accentGoldDark: '#8F5E1B',
    brassGold: '#D4AF37',
    brassGoldDark: '#997A15',
    brassGoldLight: '#FBE9B8',

    // The Cast-Iron Anchor & Heavy Chains (Brutalist Cast Iron & Steel)
    castIron: '#1F2937',
    castIronDark: '#111827',
    castIronLight: '#374151',
    steelLink: '#4B5563',
    steelLinkLight: '#9CA3AF',

    // High-Interest Debt & Warning (Deep Crimson)
    accentCrimson: '#DC2626',
    accentCrimsonDark: '#991B1B',
    accentCrimsonLight: '#FEE2E2',

    // Investment & Positive Gain (Emerald)
    accentEmerald: '#059669',
    accentEmeraldLight: '#D1FAE5',

    // Plinth & Architectural Materials
    plinthStone: '#EFEAE0',
    plinthStoneDark: '#E3D9C9',
    plinthBorder: 'rgba(117, 106, 91, 0.25)',

    // Architectural Grid Lines
    gridLine: 'rgba(117, 106, 91, 0.09)',
    gridLineHorizon: 'rgba(117, 106, 91, 0.14)',

    // Shadows & Lighting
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
    totalFrames: 1890, // 63.000s master timing plan
  },
};
