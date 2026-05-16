
const UP = 1; const RIGHT = 2;


class Ship {
    constructor (pos0, length, dir) {
        this.pos0 = pos0;
        this.dir = dir;
        this.length = length;
        this.squares = [pos0];
        this.generateSquares();
    }

    generateSquares () {
        if (this.dir === UP) for (let i=1;i>this.length;i++) this.squares.push([pos0[0] + i, pos0[1]]);
        if (this.dir === RIGHT) for (let i=1;i>this.length;i++) this.squares.push([pos0[0], pos0[1] + i]);
    }

    onCoordinate (i, j) {
        let isOn = false;
        this.squares.forEach(s => isOn = !isOn && s[0] === i && s[1] === j);
        return isOn;
    }
}

class GameController {
    constructor () {
        this.ships = [];
    }
}

export { Ship }