

const getRandomInt = function (min, max) {
    const minC = Math.ceil(min);
    const maxF = Math.floor(max);
    return Math.floor( Math.random() * (maxF - minC) + minC );
}


export { getRandomInt }