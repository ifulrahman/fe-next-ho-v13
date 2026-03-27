/**
 * Odontogram Constants
 * FDI tooth numbering system, color schemes, condition mappings, and canvas modes
 */

// ============================================================================
// CANVAS ODONTOGRAM MODES (from odontogram.js)
// ============================================================================

/**
 * Canvas interaction modes for odontogram
 */
export const ODONTOGRAM_MODE_HAPUS = 100; // DELETE/ERASE
export const ODONTOGRAM_MODE_DEFAULT = 0; // Do Nothing (Select mode)
export const ODONTOGRAM_MODE_AMF = 1; // Amalgam Filling (Black)
export const ODONTOGRAM_MODE_COF = 2; // Composite Filling (Green hatched)
export const ODONTOGRAM_MODE_FIS = 3; // Pit & Fissure Sealant (Purple)
export const ODONTOGRAM_MODE_NVT = 4; // Non-Vital Tooth (Triangle below)
export const ODONTOGRAM_MODE_RCT = 5; // Root Canal Treatment (Filled triangle)
export const ODONTOGRAM_MODE_NON = 6; // Non-existent tooth
export const ODONTOGRAM_MODE_UNE = 7; // Un-Erupted
export const ODONTOGRAM_MODE_PRE = 8; // Partial-Erupted
export const ODONTOGRAM_MODE_ANO = 9; // Anomaly (Pegshaped, micro, fusion, etc)
export const ODONTOGRAM_MODE_CARIES = 10; // Caries (Temporary filling)
export const ODONTOGRAM_MODE_CFR = 11; // Fracture (# symbol in center)
export const ODONTOGRAM_MODE_FMC = 12; // Full Metal Crown (vital tooth)
export const ODONTOGRAM_MODE_POC = 13; // Porcelain Crown (vital tooth)
export const ODONTOGRAM_MODE_RRX = 14; // Residual Root
export const ODONTOGRAM_MODE_MIS = 15; // Missing Tooth
export const ODONTOGRAM_MODE_IPX = 16; // Implant + Porcelain Crown
export const ODONTOGRAM_MODE_FRM_ACR = 17; // Partial/Full Denture
export const ODONTOGRAM_MODE_BRIDGE = 18; // Bridge
export const ODONTOGRAM_MODE_ARROW_TOP_LEFT = 19; // Arrow Top-Left
export const ODONTOGRAM_MODE_ARROW_TOP_RIGHT = 20; // Arrow Top-Right
export const ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT = 21; // Arrow Top Turn Left
export const ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT = 22; // Arrow Top Turn Right
export const ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT = 23; // Arrow Bottom-Left
export const ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT = 24; // Arrow Bottom-Right
export const ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT = 25; // Arrow Bottom Turn Left
export const ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT = 26; // Arrow Bottom Turn Right

// ============================================================================
// FDI TOOTH NUMBERING SYSTEM (International Standard)
// ============================================================================

/**
 * Permanent Teeth (Adult) - 32 teeth total
 * Quadrants numbered 1-4 clockwise from upper right
 */
export const PERMANENT_TEETH = {
  quadrant1: [18, 17, 16, 15, 14, 13, 12, 11], // Upper Right
  quadrant2: [21, 22, 23, 24, 25, 26, 27, 28], // Upper Left
  quadrant3: [31, 32, 33, 34, 35, 36, 37, 38], // Lower Left
  quadrant4: [48, 47, 46, 45, 44, 43, 42, 41], // Lower Right
} as const;

/**
 * Primary Teeth (Deciduous/Baby) - 20 teeth total
 * Quadrants numbered 5-8 clockwise from upper right
 */
export const PRIMARY_TEETH = {
  quadrant5: [55, 54, 53, 52, 51], // Upper Right
  quadrant6: [61, 62, 63, 64, 65], // Upper Left
  quadrant7: [71, 72, 73, 74, 75], // Lower Left
  quadrant8: [85, 84, 83, 82, 81], // Lower Right
} as const;

/**
 * All permanent teeth as flat array
 */
export const ALL_PERMANENT = Object.values(PERMANENT_TEETH).flat() as number[];

/**
 * All primary teeth as flat array
 */
export const ALL_PRIMARY = Object.values(PRIMARY_TEETH).flat() as number[];

/**
 * All teeth combined (permanent + primary)
 */
export const ALL_TEETH = [...ALL_PERMANENT, ...ALL_PRIMARY] as number[];

/**
 * Tooth correspondence mapping (primary → permanent)
 * Maps which permanent tooth replaces which primary tooth
 */
export const TOOTH_CORRESPONDENCE: Record<number, number> = {
  51: 11,
  52: 12,
  53: 13,
  54: 14,
  55: 15,
  61: 21,
  62: 22,
  63: 23,
  64: 24,
  65: 25,
  71: 31,
  72: 32,
  73: 33,
  74: 34,
  75: 35,
  81: 41,
  82: 42,
  83: 43,
  84: 44,
  85: 45,
} as const;

// ============================================================================
// TOOTH CONDITIONS
// ============================================================================

/**
 * Available tooth conditions
 */
export const TOOTH_CONDITIONS = {
  HEALTHY: 'healthy',
  CAVITY: 'cavity',
  CAVITIES_ALL: 'cavities_all',
  CROWN: 'crown',
  FILLING: 'filling',
  FRACTURED: 'fractured',
  ABSENT: 'absent',
  ROOT_CANAL: 'root_canal',
  IMPLANT: 'implant',
  EXTRACTED: 'extracted',
} as const;

/**
 * Treatment status
 */
export const TREATMENT_STATUS = {
  DONE: 'done',
  TODO: 'todo',
  NONE: 'none',
} as const;

// ============================================================================
// COLOR SCHEME - UPDATED FOR CORRECT BEHAVIOR
// ============================================================================

/**
 * Color mapping for tooth conditions (FILL COLORS)
 * RED for cavity, TRANSPARENT for symbols-only conditions
 */
export const CONDITION_COLORS: Record<string, string> = {
  healthy: 'transparent',
  cavity: '#DC2626', // Red-600 (RED FILL)
  cavities_all: '#DC2626', // Red-600 (RED FILL)
  crown: 'transparent', // Symbol only, no fill
  filling: '#F59E0B', // Orange-500
  fractured: 'transparent', // Symbol only, no fill
  absent: 'transparent', // Symbol only, no fill
  root_canal: 'transparent', // Symbol only, no fill
  implant: 'transparent', // Symbol only, no fill
  extracted: 'transparent', // Symbol only, no fill
} as const;

/**
 * Color mapping for treatment status
 * GREEN for Done, BLUE for To Do
 */
export const TREATMENT_COLORS: Record<string, string> = {
  done: '#10B981', // Green (Emerald-500)
  todo: '#3B82F6', // Blue (Blue-500)
  none: 'transparent',
} as const;

/**
 * Border colors for treatment status
 * Only used for DONE/TODO - otherwise BLACK
 */
export const TREATMENT_BORDER_COLORS: Record<string, string> = {
  done: '#10B981', // Green-500
  todo: '#3B82F6', // Blue-500
  none: '#000', // Black
} as const;

// ============================================================================
// LABELS & DISPLAY TEXT
// ============================================================================

/**
 * Human-readable labels for conditions
 */
export const CONDITION_LABELS: Record<string, string> = {
  healthy: 'Healthy',
  cavity: 'Cavity',
  cavities_all: 'Cavities All',
  crown: 'Crown',
  filling: 'Filling',
  fractured: 'Fractured',
  absent: 'Absent',
  root_canal: 'Root Canal',
  implant: 'Implant',
  extracted: 'Extracted',
} as const;

/**
 * Human-readable labels for treatment status
 */
export const TREATMENT_LABELS: Record<string, string> = {
  done: 'Done',
  todo: 'To Do',
  none: 'None',
} as const;

// ============================================================================
// AUTO-FILL NOTE TEMPLATES
// ============================================================================

/**
 * Template text for auto-filling notes based on condition
 */
export const NOTE_TEMPLATES: Record<string, string> = {
  healthy: '',
  cavity: 'Cavity detected - requires filling',
  cavities_all: 'Multiple cavities detected - comprehensive treatment needed',
  crown: 'Crown restoration needed',
  filling: 'Filling present',
  fractured: 'Tooth fracture - requires assessment',
  absent: 'Tooth absent',
  root_canal: 'Root canal treatment needed',
  implant: 'Implant present',
  extracted: 'Tooth extracted',
} as const;

// ============================================================================
// TOOTH SURFACE POSITIONS
// ============================================================================

/**
 * Surface positions for geometric tooth (5 parts)
 */
export const SURFACE_POSITIONS = {
  TOP: 'top', // Occlusal (chewing surface)
  BOTTOM: 'bottom', // Cervical
  LEFT: 'left', // Distal
  RIGHT: 'right', // Mesial
  CENTER: 'center', // Central
} as const;

/**
 * Dental surface terminology (FDI standard)
 */
export const DENTAL_SURFACES = {
  OCCLUSAL: 'occlusal', // Chewing surface
  MESIAL: 'mesial', // Toward midline
  DISTAL: 'distal', // Away from midline
  BUCCAL: 'buccal', // Cheek side
  LINGUAL: 'lingual', // Tongue side
  PALATAL: 'palatal', // Palate side (upper teeth)
  LABIAL: 'labial', // Lip side (front teeth)
} as const;

// ============================================================================
// SVG DIMENSIONS & POSITIONING
// ============================================================================

/**
 * Tooth SVG dimensions
 */
export const TOOTH_SIZE = {
  WIDTH: 20,
  HEIGHT: 20,
  SPACING: 5,
} as const;

/**
 * Odontogram layout positions
 * X and Y coordinates for each quadrant
 */
export const QUADRANT_POSITIONS = {
  permanent: {
    quadrant1: { x: 0, y: 0 }, // Upper Right (18-11)
    quadrant2: { x: 210, y: 0 }, // Upper Left (21-28)
    quadrant3: { x: 210, y: 120 }, // Lower Left (31-38)
    quadrant4: { x: 0, y: 120 }, // Lower Right (48-41)
  },
  primary: {
    quadrant5: { x: 75, y: 40 }, // Upper Right (55-51)
    quadrant6: { x: 210, y: 40 }, // Upper Left (61-65)
    quadrant7: { x: 210, y: 80 }, // Lower Left (71-75)
    quadrant8: { x: 75, y: 80 }, // Lower Right (85-81)
  },
} as const;

// ============================================================================
// MENU OPTIONS
// ============================================================================

/**
 * Context menu structure for tooth interaction
 */
export const MENU_OPTIONS = {
  DONE: {
    label: 'Done',
    items: [
      { value: 'cavity', label: 'Cavity' },
      { value: 'cavities_all', label: 'Cavities All' },
      { value: 'absent', label: 'Absent' },
      { value: 'crown', label: 'Crown' },
    ],
  },
  TODO: {
    label: 'To Do',
    items: [
      { value: 'cavity', label: 'Cavity' },
      { value: 'cavities_all', label: 'Cavities All' },
      { value: 'absent', label: 'Absent' },
      { value: 'crown', label: 'Crown' },
      { value: 'fractured', label: 'Fractured' },
      { value: 'filling', label: 'Filling' },
    ],
  },
} as const;

// ============================================================================
// VALIDATION RULES - UPDATED TO NOT DISABLE PRIMARY TEETH
// ============================================================================

/**
 * Check if tooth number is valid permanent tooth
 */
export const isValidPermanentTooth = (toothId: number): boolean => {
  return ALL_PERMANENT.includes(toothId);
};

/**
 * Check if tooth number is valid primary tooth
 */
export const isValidPrimaryTooth = (toothId: number): boolean => {
  return ALL_PRIMARY.includes(toothId);
};

/**
 * Check if tooth number is valid (any type)
 */
export const isValidTooth = (toothId: number): boolean => {
  return ALL_TEETH.includes(toothId);
};

/**
 * Get tooth type (permanent or primary)
 */
export const getToothType = (
  toothId: number
): 'permanent' | 'primary' | null => {
  if (isValidPermanentTooth(toothId)) {
    return 'permanent';
  }
  if (isValidPrimaryTooth(toothId)) {
    return 'primary';
  }
  return null;
};

/**
 * Get quadrant number from tooth ID
 */
export const getQuadrant = (toothId: number): number => {
  return Math.floor(toothId / 10);
};

/**
 * Check if tooth should be disabled based on patient age
 * UPDATED: Don't disable primary teeth - dentists need to mark them even for adults
 */
export const shouldDisableTooth = (
  toothId: number,
  patientAge: number
): boolean => {
  const isPermanent = isValidPermanentTooth(toothId);

  // Don't disable primary teeth - some adults still have them
  // Only disable permanent teeth for very young children (<6)
  if (isPermanent && patientAge < 6) {
    return true;
  }

  return false;
};

// ============================================================================
// EXPORT ALL
// ============================================================================

export default {
  // Canvas modes
  ODONTOGRAM_MODE_HAPUS,
  ODONTOGRAM_MODE_DEFAULT,
  ODONTOGRAM_MODE_AMF,
  ODONTOGRAM_MODE_COF,
  ODONTOGRAM_MODE_FIS,
  ODONTOGRAM_MODE_NVT,
  ODONTOGRAM_MODE_RCT,
  ODONTOGRAM_MODE_NON,
  ODONTOGRAM_MODE_UNE,
  ODONTOGRAM_MODE_PRE,
  ODONTOGRAM_MODE_ANO,
  ODONTOGRAM_MODE_CARIES,
  ODONTOGRAM_MODE_CFR,
  ODONTOGRAM_MODE_FMC,
  ODONTOGRAM_MODE_POC,
  ODONTOGRAM_MODE_RRX,
  ODONTOGRAM_MODE_MIS,
  ODONTOGRAM_MODE_IPX,
  ODONTOGRAM_MODE_FRM_ACR,
  ODONTOGRAM_MODE_BRIDGE,
  ODONTOGRAM_MODE_ARROW_TOP_LEFT,
  ODONTOGRAM_MODE_ARROW_TOP_RIGHT,
  ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT,
  ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT,
  // FDI system
  PERMANENT_TEETH,
  PRIMARY_TEETH,
  ALL_PERMANENT,
  ALL_PRIMARY,
  ALL_TEETH,
  TOOTH_CORRESPONDENCE,
  // Conditions & status
  TOOTH_CONDITIONS,
  TREATMENT_STATUS,
  CONDITION_COLORS,
  TREATMENT_COLORS,
  TREATMENT_BORDER_COLORS,
  CONDITION_LABELS,
  TREATMENT_LABELS,
  NOTE_TEMPLATES,
  // Surfaces & positioning
  SURFACE_POSITIONS,
  DENTAL_SURFACES,
  TOOTH_SIZE,
  QUADRANT_POSITIONS,
  // Menu & validation
  MENU_OPTIONS,
  isValidPermanentTooth,
  isValidPrimaryTooth,
  isValidTooth,
  getToothType,
  getQuadrant,
  shouldDisableTooth,
};