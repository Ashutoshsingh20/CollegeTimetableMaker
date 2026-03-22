document.addEventListener("DOMContentLoaded", () => {
    const saveButton = document.getElementById("save-btn");

    saveButton.addEventListener("click", () => {
        const slotsContent = document.getElementById("slots").innerHTML;
        localStorage.setItem("timetable", slotsContent);
        alert("Timetable saved successfully!");
    });

    const savedContent = localStorage.getItem("timetable");
    if (savedContent) {
        document.getElementById("slots").innerHTML = savedContent;
    }
});