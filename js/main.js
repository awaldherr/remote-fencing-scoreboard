function initStateObject(){
    return {
    scoreLeft: 0,
    scoreRight: 0,
    displaytime: millisecondsToDisplayTime(0),
    running: false,
    };
}

function millisecondsToDisplayTime(millisecondsElapsed){
    let milliseconds = fencingTimeLength - millisecondsElapsed;
    var calcMins = Math.floor(milliseconds/60000);
    var calcSeconds = Math.floor((milliseconds-(calcMins*60000))/1000);
    let displaytime = { minutes: calcMins, seconds: calcSeconds };
    return displaytime;
}