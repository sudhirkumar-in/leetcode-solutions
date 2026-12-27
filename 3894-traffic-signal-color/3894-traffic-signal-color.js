var trafficSignal = function (timer) {
    let signal = "Invalid"

    if (timer == 0) signal = "Green"
    else if (timer == 30) signal = "Orange"
    else if (30 < timer && timer <= 90) signal = "Red"

    return signal
};
