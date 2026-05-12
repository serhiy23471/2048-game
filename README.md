# 2048 Game
**2048 Game** is a classic sliding block puzzle game implemented in JavaScript. The goal is to combine tiles with the same numbers to reach the 2048 tile while keeping track of your score.

## Live Preview
[Play 2048 Game](https://serhiy23471.github.io/2048-game/)

## Design Reference
The game layout and styles are inspired by the original 2048 game: [2048 Game Reference](https://play2048.co/)

## Technologies Used
- HTML5
- CSS3 / SCSS
- JavaScript (ES6+)
- Node.js (for local development)
- npm (package manager)

## Getting Started

### Clone the repository
- git clone https://github.com/serhiy23471/2048-game.git
- cd 2048-game
- npm install
- npm start

## Features

- 4x4 game grid with numbered tiles (2, 4, 8 … 2^n)
- Arrow key controls: move tiles left, right, up, or down
- Merge tiles with the same value to increase your score
- Random 2 or 4 generated after each move (10% chance for 4)
- Game status: in-progress, won (2048 tile reached), or lost (no moves left)
- Start button switches to Restart after the first move
- Score increases by the sum of merged tiles
- Optional: animations for tile movement and merging

