'use strict';

const BOARD_SIZE = 4;
const EMPTY_CELL = 0;
const INDEX_OFFSET = 1;
const INITIAL_TILES_COUNT = 2;
const TILE_BASE_VALUE = 2;
const BONUS_TILE_VALUE = 4;
const BONUS_TILE_CHANCE = 0.1;
const MERGE_MULTIPLIER = 2;
const MERGED_PAIR_STEP = 2;
const DEFAULT_NEW_TILES_COUNT = 1;
const WIN_TILE_VALUE = 2048;

const GAME_STATUSES = {
  IDLE: 'idle',
  PLAYING: 'playing',
  WIN: 'win',
  LOSE: 'lose',
};

const ARROW_KEYS = {
  LEFT: 'ArrowLeft',
  RIGHT: 'ArrowRight',
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
};

const BUTTON_LABELS = {
  START: 'Start',
  RESTART: 'Restart',
};

module.exports = {
  ARROW_KEYS,
  BOARD_SIZE,
  BONUS_TILE_CHANCE,
  BONUS_TILE_VALUE,
  BUTTON_LABELS,
  DEFAULT_NEW_TILES_COUNT,
  EMPTY_CELL,
  GAME_STATUSES,
  INDEX_OFFSET,
  INITIAL_TILES_COUNT,
  MERGED_PAIR_STEP,
  MERGE_MULTIPLIER,
  TILE_BASE_VALUE,
  WIN_TILE_VALUE,
};
