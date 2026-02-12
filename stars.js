const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
const COUNT = 250;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function initStars() {
    stars = [];
    for (let i = 0; i < COUNT; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5 + 0.3,
            a: Math.random(),
            s: Math.random() * 0.3 + 0.05
        });
    }
}
initStars();

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let star of stars) {
        star.a += star.s * (Math.random() > 0.5 ? 1 : -1);
        star.a = Math.max(0.1, Math.min(1, star.a));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.a})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "white";
        ctx.fill();
    }
    requestAnimationFrame(animate);
}

animate();
