

const UP = 1; const RIGHT = 2;
const FIELD_WIDTH = 10, FIELD_HEIGHT = 10;
const EMPTY_CELL = " ", FILLED_CELL = "s";
const HIT_CELL = "x";
const SUNK_SHIP = 1, HIT_SHIP_NOT_SUNK = 0, MISSED = -1, HIT_BEFORE = -2;
const WIN = 10;
// const SHIPS = [5, 4, 3, 3, 2, 2, 2, 1, 1];
const SHIPS = [1, 1];



export {
    UP, RIGHT, FIELD_HEIGHT, FIELD_WIDTH, 
    EMPTY_CELL, FILLED_CELL, HIT_CELL, SHIPS,
    SUNK_SHIP, HIT_SHIP_NOT_SUNK, MISSED, HIT_BEFORE,
    WIN
}