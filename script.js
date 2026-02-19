const keys = document.querySelectorAll(".key");
function playSound(soundFile) {
    const audio =new Audio("sounds/" + soundFile);
    audio.play();
}
keys.forEach(key => {
    key.addEventListener("click", () => {
        const sound =key.getAttribute("data-sound");
        playSound(sound);
    });
});
document.addEventListener("keydown", (event) => {
    const pressedKey =event.key.toUpperCase();
    keys.forEach(key => {
        if (key.innerText===pressedKey) {
            const sound = key.getAttribute("data-sound");
            playSound(sound);
        }
    });
});
