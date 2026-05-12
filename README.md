# 2048 Game

## Introduction

Welcome to the **2048 Game** project, a JavaScript implementation of the classic 2048 puzzle game. The goal of the game is to move numbered tiles across a 4x4 grid, merge matching values, increase your score, and reach the 2048 tile.

This project focuses on clean game logic, a simple interactive interface, and a layout inspired by the original 2048 game.

### Key Features

- **Classic 4x4 Gameplay**: Play the familiar 2048 game on a standard square grid.
- **Keyboard Controls**: Move tiles using the arrow keys: up, down, left, and right.
- **Tile Merging Logic**: Tiles with the same value merge into one tile with a doubled value.
- **Score Tracking**: The score updates automatically after successful tile merges.
- **Random Tile Generation**: New tiles appear after each valid move, usually with value 2 and sometimes with value 4.
- **Win and Lose Conditions**: The game shows a message when the player reaches 2048 or when no moves are left.
- **Restart Functionality**: The player can restart the game and begin again from an empty board.

## Challenges

Developing the 2048 Game involved working with both game mechanics and interface updates. The main challenge was keeping the board state, score, and game status synchronized after every move.

### Key Challenges:

1. **Tile Movement and Merging**: Implementing correct movement in all four directions required careful handling of rows, columns, empty cells, and merged tiles.
2. **Game State Management**: The game tracks the board state, score, and current status: idle, playing, win, or lose.
3. **Win and Lose Detection**: The project checks whether the player has reached the 2048 tile or whether the board has no available moves.
4. **DOM Updates**: The interface is updated after every move so that tile values, colors, messages, and score stay in sync with the game logic.

## Technical Requirements

To run this project locally, you will need:

- Modern web browser, such as Chrome, Firefox, Safari, or Edge
- Node.js version 14.x or newer
- npm version 6.x or newer

## Installation and Setup

To install the project and run it locally, follow these steps:

1. Clone the repository:

    ```bash
    git clone https://github.com/serhiy23471/2048-game.git
    ```

2. Navigate to the project directory:

    ```bash
    cd 2048-game
    ```

3. Install dependencies:

    ```bash
    npm install
    ```

4. Start the local development server:

    ```bash
    npm start
    ```

## Usage

After starting the project, open the local development URL shown in the terminal. Press **Start** to begin the game, then use the arrow keys to move tiles around the board. Combine matching tiles to increase your score and try to reach 2048.

## Example

- [DEMO LINK](https://serhiy23471.github.io/2048-game/)

## Technologies Used

This project was built using the following technologies:

- **HTML5**: For structuring the game layout.
- **SCSS / CSS3**: For styling the board, tiles, buttons, and messages.
- **JavaScript (ES6)**: For implementing the game logic and user interaction.
- **Parcel**: For local development and project bundling.
- **Git**: For version control.
- **GitHub Pages**: For hosting the demo.

## Design Specifications

- **Reference**: The visual style is inspired by the original [2048 game](https://play2048.co/).
- **Layout**: Centered game container with a 4x4 board, score block, start/restart button, and status messages.
- **Tile Styling**: Each tile value has its own color, making the board easier to read during gameplay.
