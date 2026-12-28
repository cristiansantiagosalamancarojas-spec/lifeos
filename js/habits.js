export function timeToMinutes(time) {
    if (time === null || time === "") {
        return null;
    }
    const parts = time.split(":");
    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);
    const totalMinutes = (hours * 60) + minutes;
    return totalMinutes
};
export function calculateTimeDifference(startTime, endTime) {
    const startMinutes = timeToMinutes(startTime);
    const endMinutes = timeToMinutes(endTime);
    if (startMinutes === null || endMinutes === null) {
        return null;
    }
    let timeDifferent = endMinutes - startMinutes;
    if (timeDifferent < 0) {
        timeDifferent = timeDifferent + 1440;
    } return timeDifferent;
};

export function calculateSleepDuration(sleepTime, wakeTime) {
    return calculateTimeDifference(sleepTime, wakeTime);
}
export function calculateGetUpDelay(wakeTime, getUpTime) {
    return calculateTimeDifference(wakeTime, getUpTime);
};
export function formatDuration(totalMinutes) {
    if (totalMinutes === null) {
        return "Sin registrar";
    }
    else {
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        const message = `${hours} h ${minutes} min`;
        return message;
    }
}
export function calculateLimitStatus(actualMinutes, targetMinutes) {
    if (targetMinutes === null) {
        return "not_applicable";
    } else if (actualMinutes === null) {
        return null;
    } else if (actualMinutes <= targetMinutes) {
        return "completed";
    } else {
        return "failed";
    }
}

export function getExperimentTargets(dateKey) {
    const targets = {
        tiktokTargetMinutes: null,
        getUpDelayTargetMinutes: null
    };
    if (dateKey >= "2026-12-13" && dateKey <= "2026-12-15") {
        targets.tiktokTargetMinutes = 150;
    } else if (dateKey >= "2026-12-16" && dateKey <= "2026-12-19") {
        targets.tiktokTargetMinutes = 120;
    }
    else if (dateKey >= "2026-12-20" && dateKey <= "2026-12-22") {
        targets.tiktokTargetMinutes = 90;
    }
    else if (dateKey >= "2026-12-23" && dateKey <= "2026-12-26") {
        targets.tiktokTargetMinutes = 60;
    }
    if (dateKey >= "2026-12-13" && dateKey <= "2026-12-19") {
        targets.getUpDelayTargetMinutes = 30;
    }
    else if (dateKey >= "2026-12-20" && dateKey <= "2026-12-26") {
        targets.getUpDelayTargetMinutes = 15;
    }
    return targets;
}


