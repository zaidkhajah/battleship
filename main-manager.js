import { GameManager } from "./game-manager";

const HUMAN_PLAYER = 0;
const AI_PLAYER = 1;

class Player {
    constructor (name, type=HUMAN_PLAYER) {
        this.name = name; this.score = 0; this.type = type; this.gm = null;
    }
}

class MainManager {
    constructor () {
        this.players = [null, null];
    }

    createPlayer (pNum, name, type) {
        this.players[pNum] = new Player(name, type);
    }

    startRound () {
        this.gm = new GameManager();
        this.gm.checkForWinner().then(winnerNum => this.players[winnerNum].score++);
    }

}