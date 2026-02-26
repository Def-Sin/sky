function activateCertificate() {
    document.getElementById("initialCard").style.display = "none";
    document.getElementById("finalCard").style.display = "block";
    launchConfetti();
}
function launchConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        const hue = Math.random() * 360;
        confetti.style.backgroundColor = `hsl(${hue}, 100%, 65%)`;
        const size = 6 + Math.floor(Math.random() * 10);
        confetti.style.width = size + "px";
        confetti.style.height = size + "px";
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.animationDuration = 2 + Math.random() * 2.5 + "s";
        confetti.style.animationDelay = Math.random() * 0.5 + "s";
        document.body.appendChild(confetti);
        setTimeout(() => {
            if (confetti.parentNode) confetti.remove();
        }, 5000);
    }
}