const activities = [
    {
        id: "english",
        name: "Inglés",
    },
    {
        id: "technical-training",
        name: "Formación ténica",
    },
    {
        id: "projects",
        name: "Proyectos",
    },
    {
        id: "employment",
        name: "Empleabilidad",
    },
    {
        id: "organization",
        name: "Organización personal",
    }
]
const dayTemplates = {
    free: {
        english: 120,
        "technical-training": 120,
        projects: 60,
        employment: 120,
        organization: 15
    },
    work: {
        english: 45,
        "technical-training": 45,
        projects: 15,
        employment: 30,
        organization: 15
    },
    mixed: {
        english: 90,
        "technical-training": 90,
        projects: 30,
        employment: 90,
        organization: 15
    }
}

export function calculateTotalMinutes(goals) {
    let accumulator = 0;
    for (let i = 0; i < goals.length; i++) {
        accumulator += goals[i].targetMinutes;
    }
    return accumulator;
}

export function generateDailyGoals(dayType, customTargets = null) {
    if (dayType === "rest") {
        return [];
    }
    const goals = [];
    const template = dayType === "custom" ? customTargets : dayTemplates[dayType];
    if (!template) {
        throw new Error("Invalid day template");
    }
    for (let i = 0; i < activities.length; i++) {
        const activity = activities[i];
        const targetMinutes = template[activity.id];
        if (!Number.isSafeInteger(targetMinutes) || targetMinutes < 0) {
            throw new Error("Invalid target minutes");
        }
        if (dayType === "custom" && targetMinutes === 0) {
            continue;
        }
        const goal = {
            id: activity.id,
            name: activity.name,
            targetMinutes: template[activity.id],
            actualMinutes: null,
            status: null
        }
        goals.push(goal)
    }
    return goals;
};
export function calculateActualMinutes(goals) {
    let accumulator = 0;
    for (let i = 0; i < goals.length; i++) {
        const minutes = goals[i].actualMinutes;
        if (Number.isInteger(minutes) && minutes >= 0) {
            accumulator += minutes;
        };
    } return accumulator;
}

export function calculateTimeProgress(goals) {
    const plannedMinutes = calculateTotalMinutes(goals);

    if (plannedMinutes <= 0) {
        return null;
    }

    const actualMinutes = calculateActualMinutes(goals);

    return (actualMinutes / plannedMinutes) * 100;
}
export function calculateGoalProgress(goals) {
    const summary = {
        total: goals.length,
        completed: 0,
        partial: 0,
        failed: 0,
        notApplicable: 0,
        pending: 0,
        applicable: 0,
        progress: null
    }
    for (let i = 0; i < goals.length; i++) {
        const goal = goals[i];
        switch (goal.status) {
            case "completed":
                summary.completed++;
                break;
            case "partial":
                summary.partial++;
                break;
            case "failed":
                summary.failed++;
                break;
            case "not_applicable":
                summary.notApplicable++;
                break;
            case null:
                summary.pending++;
                break;
        }
    }
    summary.applicable = summary.total - summary.notApplicable;
    const evaluated = summary.applicable - summary.pending;
    if (summary.applicable > 0 && evaluated > 0) {
        summary.progress = ((summary.completed + 0.5 * summary.partial) / summary.applicable) * 100;
    }
    return summary;
}
const customTest = {
    english: 90,
    "technical-training": 60,
    projects: 0,
    employment: 120,
    organization: 15
};
const customGoals = generateDailyGoals("custom", customTest);
console.table(customGoals);
console.log(calculateTotalMinutes(customGoals)); 