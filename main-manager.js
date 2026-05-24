import { GameManager } from "./game-manager.js";

const HUMAN_PLAYER = 0;
const AI_PLAYER = 1;

class Player {
    constructor (name, type=HUMAN_PLAYER) {
        this.name = name; this.score = 0; this.type = type; this.gm = null;
    }
}

class MainManager {
    constructor () {
        this.players = [null, null]; this.gm = null;
    }

    createPlayer (pNum, name, type) {
        this.players[pNum] = new Player(name, type);
    }

    startRound () {
        this.gm = new GameManager();
        return this.gm;
    }

    async getRoundWinner () {
        await this.gm.getWinner().then(wp => this.players[wp].score++);
        return this.players.map(p => p.score);
    }
}


export { MainManager };