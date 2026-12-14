console.log("LifeOs initialized");
const dateElement = document.getElementById("current-date");
const today = new Date();
const formattedDate = today.toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
})
dateElement.textContent = formattedDate;
