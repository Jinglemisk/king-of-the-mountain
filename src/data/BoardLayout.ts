/**
 * Board Layout Configuration
 * Centralized configuration for the game board layout
 * Edit this file to easily adjust tile count, types, and positions
 */

import type { Tile, TileType } from '../types';

// ============================================================================
// BOARD CONFIGURATION
// ============================================================================

/**
 * Core board settings
 * Adjust these values to change board size and key positions
 */
export const BOARD_CONFIG = {
  totalTiles: 40,           // Total number of tiles on the board
  startTileIndex: 0,        // Starting position (always first tile)
  finalTileIndex: 39,       // Winning position (always last tile)
  sanctuaryTiles: [10, 21, 33],  // Safe tiles where no duels are allowed
};

// ============================================================================
// TILE DISTRIBUTION (AUTO-CALCULATED)
// ============================================================================

/**
 * Calculate tile distribution from the pattern
 * This is automatically computed from BOARD_PATTERN - no manual maintenance needed!
 * @returns Object with counts of each tile type
 */
export function getTileDistribution(): Record<TileType, number> {
  const distribution: Partial<Record<TileType, number>> = {};

  BOARD_PATTERN.forEach(type => {
    distribution[type] = (distribution[type] || 0) + 1;
  });

  return distribution as Record<TileType, number>;
}

// ============================================================================
// BOARD PATTERN
// ============================================================================

/**
 * Complete board layout pattern (left to right, top to bottom)
 *
 * Layout visualization (8 rows of 5 tiles):
 * Row 1: [0-4]   Start → Enemy1 → Treasure1 → Luck → Enemy1
 * Row 2: [5-9]   Treasure2 → Enemy2 → Luck → Enemy1 → Treasure1
 * Row 3: [10-14] Sanctuary → Luck → Enemy2 → Treasure2 → Enemy1
 * Row 4: [15-19] Luck → Treasure1 → Enemy3 → Luck → Treasure3
 * Row 5: [20-24] Enemy2 → Sanctuary → Luck → Treasure2 → Enemy1
 * Row 6: [25-29] Treasure1 → Enemy2 → Luck → Enemy3 → Treasure3
 * Row 7: [30-34] Luck → Enemy1 → Treasure2 → Sanctuary → Luck
 * Row 8: [35-39] Treasure3 → Enemy2 → Luck → Enemy3 → Final
 *
 * Balanced board with variety:
 * - 8 Enemy tiles (4 tier 1, 3 tier 2, 3 tier 3)
 * - 8 Treasure tiles (3 tier 1, 3 tier 2, 3 tier 3)
 * - 12 Luck tiles (30% for unpredictability)
 * - 3 Sanctuary tiles (safe havens at strategic positions)
 * - 2 Special tiles (Start, Final)
 * Enemies increase in difficulty as you progress
 * Sanctuaries placed at intervals for strategic rest stops
 */
export const BOARD_PATTERN: TileType[] = [
  'start',      // 0  - Starting tile
  'enemy1',     // 1  - Tier 1 enemy
  'treasure1',  // 2  - Tier 1 treasure
  'luck',       // 3  - Luck card
  'enemy1',     // 4  - Tier 1 enemy
  'treasure2',  // 5  - Tier 2 treasure
  'enemy2',     // 6  - Tier 2 enemy
  'luck',       // 7  - Luck card
  'enemy1',     // 8  - Tier 1 enemy
  'treasure1',  // 9  - Tier 1 treasure
  'sanctuary',  // 10 - Safe tile (no duels)
  'luck',       // 11 - Luck card
  'enemy2',     // 12 - Tier 2 enemy
  'treasure2',  // 13 - Tier 2 treasure
  'enemy1',     // 14 - Tier 1 enemy
  'luck',       // 15 - Luck card
  'treasure1',  // 16 - Tier 1 treasure
  'enemy3',     // 17 - Tier 3 enemy
  'luck',       // 18 - Luck card
  'treasure3',  // 19 - Tier 3 treasure
  'enemy2',     // 20 - Tier 2 enemy
  'sanctuary',  // 21 - Safe tile (no duels)
  'luck',       // 22 - Luck card
  'treasure2',  // 23 - Tier 2 treasure
  'enemy1',     // 24 - Tier 1 enemy
  'treasure1',  // 25 - Tier 1 treasure
  'enemy2',     // 26 - Tier 2 enemy
  'luck',       // 27 - Luck card
  'enemy3',     // 28 - Tier 3 enemy
  'treasure3',  // 29 - Tier 3 treasure
  'luck',       // 30 - Luck card
  'enemy1',     // 31 - Tier 1 enemy
  'treasure2',  // 32 - Tier 2 treasure
  'sanctuary',  // 33 - Safe tile (no duels)
  'luck',       // 34 - Luck card
  'treasure3',  // 35 - Tier 3 treasure
  'enemy2',     // 36 - Tier 2 enemy
  'luck',       // 37 - Luck card
  'enemy3',     // 38 - Tier 3 enemy
  'final',      // 39 - Final/winning tile
];

// ============================================================================
// VALIDATION FUNCTIONS
// ============================================================================

/**
 * Validate that the board layout configuration is correct
 * Checks for consistency between pattern, config, and distribution
 * @returns True if valid, throws error if invalid
 */
export function validateBoardLayout(): boolean {
  // Check pattern length matches total tiles
  if (BOARD_PATTERN.length !== BOARD_CONFIG.totalTiles) {
    throw new Error(
      `Board pattern length (${BOARD_PATTERN.length}) does not match total tiles (${BOARD_CONFIG.totalTiles})`
    );
  }

  // Check start tile is at correct position
  if (BOARD_PATTERN[BOARD_CONFIG.startTileIndex] !== 'start') {
    throw new Error(
      `Start tile must be at position ${BOARD_CONFIG.startTileIndex}`
    );
  }

  // Check final tile is at correct position
  if (BOARD_PATTERN[BOARD_CONFIG.finalTileIndex] !== 'final') {
    throw new Error(
      `Final tile must be at position ${BOARD_CONFIG.finalTileIndex}`
    );
  }

  // Check sanctuary tiles are at correct positions
  for (const sanctuaryPos of BOARD_CONFIG.sanctuaryTiles) {
    if (BOARD_PATTERN[sanctuaryPos] !== 'sanctuary') {
      throw new Error(
        `Sanctuary tile expected at position ${sanctuaryPos}`
      );
    }
  }

  // Validation passes - distribution is auto-calculated from pattern
  // No need to validate counts since pattern is the single source of truth

  return true;
}

// ============================================================================
// GENERATION FUNCTIONS
// ============================================================================

/**
 * Generate the game board tiles from the configured pattern
 * This replaces the old hardcoded generateTiles() function
 * @returns Array of Tile objects for the game board
 */
export function generateBoardTiles(): Tile[] {
  // Validate before generating
  validateBoardLayout();

  // Map pattern to Tile objects
  return BOARD_PATTERN.map((type, id) => ({
    id,
    type
  }));
}

/**
 * Get tile information by position
 * @param position - Tile position (0-39)
 * @returns Tile object at that position, or null if invalid
 */
export function getTileByPosition(position: number): Tile | null {
  if (position < 0 || position >= BOARD_CONFIG.totalTiles) {
    return null;
  }

  return {
    id: position,
    type: BOARD_PATTERN[position],
  };
}

/**
 * Get all positions of a specific tile type
 * @param tileType - The tile type to search for
 * @returns Array of positions where this tile type exists
 */
export function getPositionsOfType(tileType: TileType): number[] {
  const positions: number[] = [];
  BOARD_PATTERN.forEach((type, index) => {
    if (type === tileType) {
      positions.push(index);
    }
  });
  return positions;
}

/**
 * Check if a position is a sanctuary tile
 * @param position - Tile position to check
 * @returns True if position is a sanctuary
 */
export function isSanctuaryTile(position: number): boolean {
  return BOARD_CONFIG.sanctuaryTiles.includes(position);
}

// ============================================================================
// EXPORTS
// ============================================================================

// Export everything for easy access
export default {
  BOARD_CONFIG,
  BOARD_PATTERN,
  getTileDistribution,
  validateBoardLayout,
  generateBoardTiles,
  getTileByPosition,
  getPositionsOfType,
  isSanctuaryTile,
};
