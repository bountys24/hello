const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

let hearts = [];

/* сердце */
class Heart {
    constructor(randomY = true) {
        this.x = Math.random() * canvas.width;
        this.y = randomY ? Math.random() * canvas.height : -20;

        this.size = Math.random() * 16 + 10;
        this.speed = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.8 + 0.2;
    }

    update() {
        this.y += this.speed;

        if (this.y > canvas.height + 20) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255,70,110,${this.alpha})`;

        const s = this.size;

        ctx.beginPath();
        ctx.moveTo(this.x, this.y);

        ctx.bezierCurveTo(this.x - s/2, this.y - s/2,
                          this.x - s, this.y + s/3,
                          this.x, this.y + s);

        ctx.bezierCurveTo(this.x + s, this.y + s/3,
                          this.x + s/2, this.y - s/2,
                          this.x, this.y);

        ctx.fill();
    }
}

/* 🔥 сразу МНОГО по всему экрану */
for (let i = 0; i < 220; i++) {
    hearts.push(new Heart(true));
}

/* анимация */
function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    hearts.forEach(h=>{
        h.update();
        h.draw();
    });

    requestAnimationFrame(animate);
}

animate();
