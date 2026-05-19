
import { FIELD_WIDTH, FIELD_HEIGHT } from "./constants.js";

const getRandomInt = function (min, max) {
    const minC = Math.ceil(min);
    const maxF = Math.floor(max);
    return Math.floor( Math.random() * (maxF - minC) + minC );
}

const getIndexFrom = function (i, j) {
    return i * FIELD_WIDTH + j;
}

const getIJFrom = function (index) {
    const j = index % FIELD_WIDTH;
    const i = (index - j) / FIELD_WIDTH;
    return [i, j];
}

export { getRandomInt, getIndexFrom, getIJFrom }