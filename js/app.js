
//Importación funciones desde goals
import {
    generateDailyGoals,
    calculateTotalMinutes,
    calculateActualMinutes,
    calculateTimeProgress,
    calculateGoalProgress,

} from "./goals.js";

import {
    timeToMinutes,
    calculateSleepDuration,
    calculateGetUpDelay,
    formatDuration,
    calculateLimitStatus,
    getExperimentTargets
} from "./habits.js";

console.log("LifeOs initialized");
const dateElement = document.getElementById("current-date");
const today = new Date();
const formattedDate = today.toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

dateElement.textContent = formattedDate;

const dayTypeSelector = document.getElementById("day-type");
const dailyGoalsContainer = document.getElementById("daily-goals");
const customSection = document.getElementById("custom-section");
const customForm = document.getElementById("custom-form");
const customError = document.getElementById("custom-error");

dayTypeSelector.addEventListener("change", function () {
    const selectedDayType = dayTypeSelector.value;

    if (selectedDayType == "free" || selectedDayType == "work"
        || selectedDayType == "mixed" || selectedDayType == "rest") {
        const goals = generateDailyGoals(selectedDayType);
        const totalMinutes = calculateTotalMinutes(goals);
        renderGoals(goals);
        renderSummary(goals);

        console.table(goals);
        console.log("Minutos totales de la Jornada: " + totalMinutes);
    } else if (selectedDayType == "custom") {
        customSection.hidden = false;
        customForm.hidden = true;
        dailyGoalsContainer.replaceChildren();
    }
});

const goalStatuses = [
    {
        label: "Completado",
        value: "completed"
    },
    {
        label: "Parcial",
        value: "partial"
    },
    {
        label: "Incumplido",
        value: "failed"
    },
    {
        label: "No aplica",
        value: "not_applicable"
    }
];

function renderGoals(goals) {
    dailyGoalsContainer.replaceChildren();
    if (goals.length === 0) {
        dailyGoalsContainer.textContent = "No tienes objetivos obligatoreos para esta jornada.";
        return;
    }

    for (let i = 0; i < goals.length; i++) {

        const goal = goals[i];

        // Create the card.
        const card = document.createElement("article");
        card.classList.add("goal-card");

        // Create the title.
        const title = document.createElement("h3");
        title.textContent = goal.name;

        // Create the description.
        const description = document.createElement("p");
        description.textContent = "Meta: " + goal.targetMinutes + " minutos";

        // Create the status container.
        const statusContainer = document.createElement("div");
        statusContainer.classList.add("status-container");
        //Create the buttons and its logic
        for (let j = 0; j < goalStatuses.length; j++) {
            const status = goalStatuses[j];
            const button = document.createElement("button");
            button.textContent = status.label;
            button.type = "button";
            button.dataset.status = status.value;
            button.setAttribute("aria-presed", "false")

            button.addEventListener("click", function () {
                goal.status = status.value;
                const buttons = statusContainer.querySelectorAll("button");
                for (let k = 0; k < buttons.length; k++) {
                    buttons[k].setAttribute("aria-pressed", "false");
                }
                renderSummary(goals);
                button.setAttribute("aria-pressed", "true");
            });
            statusContainer.appendChild(button);
        }
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(statusContainer);

        dailyGoalsContainer.appendChild(card);

        //create the camps of field
        const minutesContainer = document.createElement("div")
        minutesContainer.classList.add("minutes-container");
        const minutesLabel = document.createElement("label");
        minutesLabel.textContent = "Minutos realizados";

        const minutesInput = document.createElement("input");
        minutesInput.type = "number";
        minutesInput.min = "0";
        minutesInput.step = "1";
        minutesInput.placeholder = "ej. 90"

        minutesInput.id = "minutes-" + goal.id;
        minutesLabel.htmlFor = minutesInput.id;
        minutesInput.addEventListener("input", function () {
            const value = minutesInput.value;
            if (value == "") {
                goal.actualMinutes = null;

            } else {
                const minutes = Number(value);
                if (Number.isInteger(minutes) && minutes >= 0) {
                    goal.actualMinutes = minutes;
                } else {
                    goal.actualMinutes = null;
                    console.log("Invalid value")
                }
            }
            renderSummary(goals);
            console.log(goal);
        });
        minutesContainer.appendChild(minutesLabel);
        minutesContainer.appendChild(minutesInput);
        card.appendChild(minutesContainer);

        const notesContainer = document.createElement("div");
        notesContainer.classList.add("notes-container");

        const notesLabel = document.createElement("label");
        notesLabel.textContent = "Observaciones (opcional)";

        const notesInput = document.createElement("textarea");
        notesInput.placeholder = "¿Cómo te fue en esta actividad?";
        notesInput.rows = 3;

        notesInput.id = "notes-" + goal.id;
        notesLabel.htmlFor = notesInput.id;

        notesInput.addEventListener("input", function () {
            goal.notes = notesInput.value;
            console.log(goal);
        });
        notesContainer.appendChild(notesLabel);
        notesContainer.appendChild(notesInput);
        card.appendChild(notesContainer);

    }
}
const summarySection = document.getElementById("summary-section");
function formatPercentage(value) {
    if (value === null) {
        return "Sin registrar";
    }
    return value.toFixed(2) + " %";
}
function renderSummary(goals) {
    const plannedMinutes = calculateTotalMinutes(goals);
    const actualMinutes = calculateActualMinutes(goals);
    const timeProgress = calculateTimeProgress(goals);
    const summary = calculateGoalProgress(goals);

    document.getElementById("planned-minutes").textContent = plannedMinutes;
    document.getElementById("actual-minutes").textContent = actualMinutes;
    document.getElementById("time-progress").textContent = formatPercentage(timeProgress);
    document.getElementById("goal-progress").textContent = formatPercentage(summary.progress);
    document.getElementById("completed-count").textContent = summary.completed;
    document.getElementById("partial-count").textContent = summary.partial;
    document.getElementById("not-applicable-count").textContent = summary.notApplicable;
    document.getElementById("pending-count").textContent = summary.pending;
    document.getElementById("failed-count").textContent = summary.failed;
    summarySection.hidden = false;
}

customForm.addEventListener("submit", function (event) {
    event.preventDefault();
    customError.textContent = "";
    const formData = new FormData(customForm);
    const customTargets = {};
    for (const [activityId, value] of formData) {
        const minutes = Number(value);
        if (value === "" || !Number.isSafeInteger(minutes) || minutes < 0) {
            customError.textContent = "Introduce minutos enteros mayores o iguales a cero.";
            return;
        }
        customTargets[activityId] = minutes;
    }
    console.log(customTargets);
    const customGoals = generateDailyGoals("custom", customTargets);
    renderGoals(customGoals);
    renderSummary(customGoals);
});

const habits = {
    bedtime: null,
    sleepTime: null,
    wakeTime: null,
    getUpTime: null,
    tiktokMinutes: null
};

const bedtimeInput = document.getElementById("bedtime");
const sleepTimeInput = document.getElementById("sleep-time");
const wakeTimeInput = document.getElementById("wake-time");
const getUpTimeInput = document.getElementById("get-up-time");
const tiktokMinutesInput = document.getElementById("tiktok-minutes");
const sleepDurationElement = document.getElementById("sleep-duration");
const getUpDelayElement = document.getElementById("get-up-delay");

bedtimeInput.addEventListener("input", function () {
    habits.bedtime = bedtimeInput.value === "" ? null : bedtimeInput.value;
    renderHabitSummary();
})

sleepTimeInput.addEventListener("input", function () {
    habits.sleepTime = sleepTimeInput.value === "" ? null : sleepTimeInput.value;
    renderHabitSummary();
});

wakeTimeInput.addEventListener("input", function () {
    habits.wakeTime = wakeTimeInput.value === "" ? null : wakeTimeInput.value;
    renderHabitSummary();
});

getUpTimeInput.addEventListener("input", function () {
    habits.getUpTime = getUpTimeInput.value === "" ? null : getUpTimeInput.value;
    renderHabitSummary();
});

tiktokMinutesInput.addEventListener("input", function () {
    const value = tiktokMinutesInput.value;
    if (value === "") {
        habits.tiktokMinutes = null;
    } else {
        const minutes = Number(value);
        if (Number.isSafeInteger(minutes) && minutes >= 0) {
            habits.tiktokMinutes = minutes;
        } else {
            habits.tiktokMinutes = null;
        }
    }
    renderHabitSummary();
})
function renderHabitSummary() {
    const sleepDuration = calculateSleepDuration(
        habits.sleepTime,
        habits.wakeTime
    );

    const getUpDelay = calculateGetUpDelay(
        habits.wakeTime,
        habits.getUpTime
    )

    sleepDurationElement.textContent = formatDuration(sleepDuration);
    getUpDelayElement.textContent = formatDuration(getUpDelay);

    const tiktokStatus = calculateLimitStatus(
        habits.tiktokMinutes,
        experimentTargets.tiktokTargetMinutes
    );

    tiktokStatusElement.textContent = formatHabitStatus(tiktokStatus);
    tiktokTargetElement.textContent = experimentTargets.tiktokTargetMinutes === null
        ? "Meta: Sin configurar" :
        `Meta máxima:${experimentTargets.tiktokTargetMinutes} min`

    const getUpStatus = calculateLimitStatus(
        getUpDelay,
        experimentTargets.getUpDelayTargetMinutes
    )

    getUpStatusElement.textContent = formatHabitStatus(getUpStatus);
    getUpTargetElement.textContent = experimentTargets.getUpDelayTargetMinutes === null
        ? "Meta: sin configurar" :
        `Meta máxima: ${experimentTargets.getUpDelayTargetMinutes} min`
}

function getLocalDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`;
}

const dateKey = getLocalDateKey(today);
const experimentTargets = getExperimentTargets(dateKey);
const getUpTargetElement = document.getElementById("get-up-target");
const getUpStatusElement = document.getElementById("get-up-status");
const tiktokTargetElement = document.getElementById("tiktok-target");
const tiktokStatusElement = document.getElementById("tiktok-status");

function formatHabitStatus(status) {
    switch (status) {
        case "completed":
            return "Cumplido";
        case "failed":
            return "Incumplido";
        case "not_applicable":
            return "No aplica";
        case null:
            return "Sin registrar";
        default:
            return "Estado desconocido";
    }
}

