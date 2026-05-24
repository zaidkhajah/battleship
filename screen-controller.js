 
import { SUNK_SHIP, HIT_SHIP_NOT_SUNK, MISSED, HIT_BEFORE, WIN } from "./constants.js";
import { getIndexFrom, getIJFrom } from "./support-functions.js";
import { GameManager } from "./game-manager.js";
import { MainManager } from "./main-manager.js";

class GameInterfaceController {
    constructor (gm) {
        this.gm = gm;
        this.fields = [document.getElementById("p1-field"), document.getElementById("p2-field")];
        this.scoreElements = [document.getElementById("p1-score"), document.getElementById("p2-score")];
        this.generateCells();
        this.activateOPFieldElement();
        this.showShips(0); this.showShips(1);
        this.addEventListeners();
    }

    removeAllCells () {
        this.fields.forEach(field => field.innerHTML = "");
    }

    newGame (gm) {
        this.gm = gm;
    }

    createCellElement () {
        const e = document.createElement("div");
        e.className = "cell";
        return e;
    }

    generateCells () {
        for (let i=0; i<100; i++) {
            this.fields[0].appendChild(this.createCellElement());
            this.fields[1].appendChild(this.createCellElement());
        }
    }

    showShips (player) {
        console.log(this.gm.getShipCells(player))
        this.gm.getShipCells(player).forEach((ship, shipNum) => ship
        .forEach(([i, j]) => this.fields[player]
        .children.item(getIndexFrom(i, j)).classList.add("ship", String(shipNum))));
    }

    activateOPFieldElement () {
        this.fields[this.gm.cp].classList.add("not-active"); 
        this.fields[this.gm.op].classList.remove("not-active");
    }

    deactivateFields () {
        this.fields.forEach(f => f.classList.add("not-active")); 
    }

    fieldClickHandler (event, parent) {
        const cell = event.target.closest(".cell");
        this.gm.hit(...getIJFrom(Array.from(parent.children).findIndex(child => child === cell)));
        cell.classList.add("hit");
        this.scoreElements.forEach((se, player) => se.innerText = this.gm.scores[player]);
        this.activateOPFieldElement();
    }

    addEventListeners () {
        this.fields[0].addEventListener("click", event => this.fieldClickHandler(event, this.fields[0]));
        this.fields[1].addEventListener("click", event => this.fieldClickHandler(event, this.fields[1]));
    }
}


class ScreenController {
    constructor () {
        this.pNamesInput = [
            document.getElementById("p1-name-input"),
            document.getElementById("p2-name-input")
        ];
        this.pNamesDisp = [
            document.getElementById("p1-name-display"),
            document.getElementById("p2-name-display")
        ];

        this.pMatchScores = [
            document.getElementById("p1-match-score"),
            document.getElementById("p2-match-score")
        ];

        this.startMatchBtn = document.getElementById("start-match-btn");
        this.game = document.getElementById("game");

        this.playAnotherDiv = document.getElementById("play-another-round");

        this.addListeners();

        this.mc = new MainManager();
        this.gi = null;
    }

    updateScoreElements () {
        this.pMatchScores.forEach((e, i) => e.innerText = this.mc.players[i].score);
    }

    async startMatchBtnClickHandler () {
        this.pNamesInput.forEach((e, i) => {
            this.mc.createPlayer(i, e.value, 0);
            this.pNamesDisp[i].innerText = this.mc.players[i].name;
            this.pMatchScores[i].innerText = 0;
        });
        this.startRound();
    }

    async startRound () {
        this.game.classList.remove("hidden");
        if (this.gi) this.gi.removeAllCells();
        this.gi = new GameInterfaceController(this.mc.startRound());
        await this.mc.getRoundWinner();
        this.updateScoreElements();
        this.playAnotherDiv.classList.remove("hidden");
    }

    playAnotherRound (event) {
        const targetBtn = event.target.closest("button");
        if (!targetBtn) return;
        if (targetBtn.name === "par-yes") this.startRound();
        if (targetBtn.name === "par-no") this.game.classList.add("hidden");
        this.playAnotherDiv.classList.add("hidden");
    }

    addListeners () {
        this.startMatchBtn.addEventListener("click", () => this.startMatchBtnClickHandler());
        this.playAnotherDiv.addEventListener("click", event => this.playAnotherRound(event));
    }
}

export { ScreenController }