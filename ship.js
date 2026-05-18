import {UP, RIGHT, FIELD_WIDTH, FIELD_HEIGHT} from "./constants.js"

class Ship {
    constructor (p0, length, dir) {
        if (!this.isLegalPos(p0, length, dir)) throw new Error("illegal position info, make sure that the entered position is valid");     
        this.squares = [p0];
        this.generateSquares(p0, length, dir);
        this.hits = 0;
        this.isSunk = false;
    }

    isLegalPos (p0, length, dir) {
        return length > 0 && p0[1] >= 0 && p0[0] >= 0 && p0[1] < 10 && p0[0] < 10 &&
        (( dir === UP && p0[0] + length - 1 < FIELD_HEIGHT ) 
        || ( dir === RIGHT && p0[1] + length - 1 < FIELD_WIDTH ));
    }

    generateSquares (p0, length, dir) {
        if (dir === UP) for (let i=1;i<length;i++) this.squares.push([p0[0] + i, p0[1]]);
        if (dir === RIGHT) for (let i=1;i<length;i++) this.squares.push([p0[0], p0[1] + i]);
    }

    isOnCoordinate (i, j) {
        return this.squares.reduce((isOn, s) => isOn = isOn || !isOn && s[0] === i && s[1] === j, false);
    }

    hit () {
        if (this.isSunk) throw new Error("the ship is sunk, you cannot hit it anymore.")
        this.hits += 1;
        if (this.hits === this.squares.length) this.isSunk = true;
        return this.isSunk;
    }
}




export { Ship }