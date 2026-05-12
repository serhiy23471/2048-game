'use strict';

const {
  BOARD_SIZE,
  BONUS_TILE_CHANCE,
  BONUS_TILE_VALUE,
  DEFAULT_NEW_TILES_COUNT,
  EMPTY_CELL,
  GAME_STATUSES,
  INDEX_OFFSET,
  INITIAL_TILES_COUNT,
  MERGED_PAIR_STEP,
  MERGE_MULTIPLIER,
  TILE_BASE_VALUE,
  WIN_TILE_VALUE,
} = require('./constants');

class Game {
  constructor(initialState = this.generateDefaultState()) {
    this.initialState = initialState;
    this.state = initialState.map((row) => [...row]);
    this.status = GAME_STATUSES.IDLE;
    this.score = 0;
  }

  generateDefaultState() {
    return Array(BOARD_SIZE)
      .fill(EMPTY_CELL)
      .map(() => Array(BOARD_SIZE).fill(EMPTY_CELL));
  }

  moveLeft() {
    if (!this.isStateValid(this.state)) {
      return;
    }

    const updatedState = this.state.map((row) => this.applyMove(row));

    this.updateGameState(updatedState);
    this.completeMoveTasks();
  }

  moveRight() {
    const reversedState = this.state.map((row) => [...row].reverse());

    if (!this.isStateValid(reversedState)) {
      return;
    }

    const updatedState = reversedState.map((row) =>
      this.applyMove(row).reverse());

    if (!this.isStateDifferent(this.state, updatedState)) {
      return;
    }

    this.updateGameState(updatedState);
    this.completeMoveTasks();
  }

  moveUp() {
    const rotatedRightState = this.rotateRight(this.state);

    if (!this.isStateValid(rotatedRightState)) {
      return;
    }

    const updatedState = rotatedRightState.map((row) =>
      this.applyMove([...row]));
    const rotatedLeftState = this.rotateLeft(updatedState);

    this.updateGameState(rotatedLeftState);
    this.completeMoveTasks();
  }

  moveDown() {
    const rotatedRightState = this.rotateRight(this.state);
    const reversedState = rotatedRightState.map((row) => [...row].reverse());

    if (!this.isStateValid(reversedState)) {
      return;
    }

    const updatedState = reversedState.map((row) =>
      this.applyMove(row).reverse());
    const rotatedLeftState = this.rotateLeft(updatedState);

    this.updateGameState(rotatedLeftState);
    this.completeMoveTasks();
  }

  isStateDifferent(stateA, stateB) {
    return JSON.stringify(stateA) !== JSON.stringify(stateB);
  }

  applyMove(vector) {
    const newRow = [];
    let i = 0;

    while (i < vector.length) {
      const current = vector[i];
      const next = vector[i + INDEX_OFFSET];

      if (current) {
        if (current === next) {
          const mergedValue = current * MERGE_MULTIPLIER;

          newRow.push(mergedValue);
          this.score += mergedValue;
          i += MERGED_PAIR_STEP;
        } else {
          newRow.push(current);
          i++;
        }
      } else {
        i++;
      }
    }

    while (newRow.length < vector.length) {
      newRow.push(EMPTY_CELL);
    }

    return newRow;
  }

  getScore() {
    return this.score;
  }

  getState() {
    return this.state;
  }

  getStatus() {
    return this.status;
  }

  start() {
    this.status = GAME_STATUSES.PLAYING;
    this.completeMoveTasks(INITIAL_TILES_COUNT);
  }

  restart() {
    this.resetState();
    this.status = GAME_STATUSES.IDLE;
    this.score = 0;
  }

  generateNewTile() {
    const emptyCells = this.getEmptyCells();

    if (emptyCells.length === 0) {
      return;
    }

    const randomCell
      = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const [row, col] = randomCell;

    this.state[row][col]
      = Math.random() < 1 - BONUS_TILE_CHANCE
        ? TILE_BASE_VALUE
        : BONUS_TILE_VALUE;
  }

  getEmptyCells() {
    const matrix = this.getState();

    return matrix
      .flatMap((row, rowIndex) =>
        row.map((cell, colIndex) =>
          (cell === EMPTY_CELL ? [rowIndex, colIndex] : null)))
      .filter(Boolean);
  }

  rotateLeft(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const resultMatrix = Array.from({ length: cols }, () =>
      Array(rows).fill(EMPTY_CELL));

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const newRow = col;
        const newCol = rows - INDEX_OFFSET - row;

        resultMatrix[newRow][newCol] = matrix[row][col];
      }
    }

    return resultMatrix;
  }

  rotateRight(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const resultMatrix = Array.from({ length: cols }, () =>
      Array(rows).fill(EMPTY_CELL));

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const newRow = cols - INDEX_OFFSET - col;
        const newCol = row;

        resultMatrix[newRow][newCol] = matrix[row][col];
      }
    }

    return resultMatrix;
  }

  isStateValid(state) {
    if (this.status !== GAME_STATUSES.PLAYING) {
      return false;
    }

    for (const row of state) {
      let hasAdjacentEqualCells = false;
      let hasIsolatedEmptyCell = false;

      for (let i = 0; i < row.length - INDEX_OFFSET; i++) {
        if (row[i] === row[i + INDEX_OFFSET]) {
          hasAdjacentEqualCells = true;
          break;
        }

        if (row[i] === EMPTY_CELL) {
          hasIsolatedEmptyCell = true;
        }
      }

      if (hasAdjacentEqualCells || hasIsolatedEmptyCell) {
        return true;
      }
    }

    return false;
  }

  completeMoveTasks(count = DEFAULT_NEW_TILES_COUNT) {
    for (let i = 0; i < count; i++) {
      this.generateNewTile();
    }

    const state = this.getState();

    if (this.isVictory(state)) {
      this.status = GAME_STATUSES.WIN;
    } else if (this.isDefeat(state)) {
      this.status = GAME_STATUSES.LOSE;
    }
  }

  isDefeat(state) {
    const rotatedState = this.rotateRight(state);

    return [state, rotatedState].every(
      (currentState) => !this.isStateValid(currentState),
    );
  }

  isVictory(state) {
    return state.flat().includes(WIN_TILE_VALUE);
  }

  resetState() {
    this.state = this.initialState.map((row) => [...row]);
  }

  updateGameState(state) {
    this.state = state;
  }
}

module.exports = Game;
