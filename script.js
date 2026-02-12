
document.getElementById("researchForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const country = document.getElementById("country").value;
    const name = document.getElementById("fullname").value;
    const phone = document.getElementById("phone").value;

    const registrationNumber = "MI-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("confirmation").innerHTML = `
        ✅ Votre recherche a été reçue avec succès <br><br>
        👤 Nom : ${name}<br>
        🌍 Pays : ${country}<br>
        📞 Téléphone : ${phone}<br>
        🆔 Numéro d’enregistrement : <strong>${registrationNumber}</strong>
    `;

    this.reset();
});
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
const STAR_COUNT = 300;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.8 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.3 + 0.05,
            glow: Math.random() * 0.5 + 0.5
        });
    }
}
createStars();

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let star of stars) {
        star.alpha += star.speed * (Math.random() > 0.5 ? 1 : -1);

        if (star.alpha <= 0) star.alpha = 0;
        if (star.alpha >= 1) star.alpha = 1;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.shadowBlur = 10 * star.glow;
        ctx.shadowColor = "white";
        ctx.fill();
    }

    requestAnimationFrame(drawStars);
}

drawStars();