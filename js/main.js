const alarmAudio = new Audio('media/alarm.wav');
const beepAudio = new Audio('media/beep.wav');

function playAlarm() {
    alarmAudio.play();
}

function playBeep() {
    beepAudio.play();
}

function initStateObject(){
    let state = {
        scoreLeft: 0,
        scoreRight: 0,
        displaytime: 0,
        elapsed: 0,
        //fencingtime: 1000*60*3, // normal fencing time 3 minutes
        fencingtime: 4000,
        running: false,
        connectedIds: [],
    };
    state.displaytime = millisecondsToDisplayTime(state.elapsed, state.fencingtime);
    return state;
}

function millisecondsToDisplayTime(elapsed, fencingtime){
    let milliseconds = fencingtime - elapsed;
    var calcMins = Math.floor(milliseconds/60000);
    var calcSeconds = Math.floor((milliseconds-(calcMins*60000))/1000);
    let displaytime = { minutes: calcMins, seconds: calcSeconds };
    return displaytime;
}