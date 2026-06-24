document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key === "z") {
        event.preventDefault(); // Prevent default browser action
        window.location.replace("game.html");
    }
    if (event.ctrlKey && event.key === ",") {
        event.preventDefault(); // Prevent default browser action
        window.location.replace("settings.html")
    }
    if (event.ctrlKey && event.key === "g") {
        event.preventDefault(); // Prevent default browser action
        window.location.replace("best_scores.html")
    }
});