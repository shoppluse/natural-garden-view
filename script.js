const canvas = document.getElementById('gardenCanvas');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let isNight = false;
let isRaining = false;
const plants = [];
const raindrops = [];
const butterflies = [];

// Initialize Environment
for (let i = 0; i < 100; i++) {
    raindrops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 20 + 10,
        speed: Math.random() * 15 + 10
    });
}

for (let i = 0; i < 8; i++) {
    butterflies.push({
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.6),
        size: Math.random() * 6 + 4,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 1 + 0.5
    });
}

// Generate initial realistic plants across terrain
for (let x = 50; x < window.innerWidth; x += 70) {
    plants.push({
        x: x + (Math.random() * 30 - 15),
        y: canvas.height - (Math.random() * 40 + 20),
        height: Math.random() * 120 + 80,
        type: Math.random() > 0.4 ? 'tree' : 'flower',
        sway: Math.random() * Math.PI
    });
}

document.getElementById('toggleTime').addEventListener('click', () => {
    isNight = !isNight;
});

document.getElementById('toggleWeather').addEventListener('click', () => {
    isRaining = !isRaining;
});

document.getElementById('plantSeed').addEventListener('click', () => {
    plants.push({
        x: Math.random() * canvas.width,
        y: canvas.height - (Math.random() * 40 + 20),
        height: Math.random() * 120 + 80,
        type: Math.random() > 0.4 ? 'tree' : 'flower',
        sway: Math.random() * Math.PI
    });
});

function animate() {
    // Sky background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (isNight) {
        grad.addColorStop(0, '#090d16');
        grad.addColorStop(1, '#1e293b');
    } else {
        grad.addColorStop(0, '#38bdf8');
        grad.addColorStop(0.5, '#bae6fd');
        grad.addColorStop(1, '#fef08a');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ground / Terrain
    ctx.fillStyle = isNight ? '#064e3b' : '#15803d';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 60);
    ctx.bezierCurveTo(canvas.width * 0.3, canvas.height - 100, canvas.width * 0.7, canvas.height - 20, canvas.width, canvas.height - 80);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.fill();

    // Draw Plants
    plants.forEach(p => {
        p.sway += 0.02;
        const swayOffset = Math.sin(p.sway) * 6;

        if (p.type === 'tree') {
            // Trunk
            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.moveTo(p.x - 8, canvas.height);
            ctx.lineTo(p.x - 4, p.y);
            ctx.lineTo(p.x + 4, p.y);
            ctx.lineTo(p.x + 8, canvas.height);
            ctx.fill();

            // Foliage layers
            ctx.fillStyle = isNight ? '#065f46' : '#166534';
            ctx.beginPath();
            ctx.arc(p.x + swayOffset * 0.5, p.y - 30, 45, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isNight ? '#047857' : '#22c55e';
            ctx.beginPath();
            ctx.arc(p.x + swayOffset * 0.5 - 15, p.y - 15, 30, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(p.x + swayOffset * 0.5 + 15, p.y - 15, 30, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Stem
            ctx.strokeStyle = '#15803d';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(p.x, canvas.height - 60);
            ctx.quadraticCurveTo(p.x + swayOffset, p.y + 20, p.x + swayOffset * 1.5, p.y);
            ctx.stroke();

            // Flower Bloom
            ctx.fillStyle = '#f43f5e';
            for (let i = 0; i < 5; i++) {
                const angle = (i * Math.PI * 2) / 5;
                const petalX = (p.x + swayOffset * 1.5) + Math.cos(angle) * 12;
                const petalY = p.y + Math.sin(angle) * 12;
                ctx.beginPath();
                ctx.arc(petalX, petalY, 10, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(p.x + swayOffset * 1.5, p.y, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    // Draw Rain
    if (isRaining) {
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.6)';
        ctx.lineWidth = 1.5;
        raindrops.forEach(drop => {
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 2, drop.y + drop.length);
            ctx.stroke();
            drop.y += drop.speed;
            drop.x -= 1;
            if (drop.y > canvas.height) {
                drop.y = -20;
                drop.x = Math.random() * canvas.width;
            }
        });
    }

    // Draw Butterflies
    butterflies.forEach(b => {
        b.angle += 0.05;
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed * 0.5;

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(b.x - 4, b.y, b.size, b.size * 1.5, Math.PI / 4, 0, Math.PI * 2);
        ctx.ellipse(b.x + 4, b.y, b.size, b.size * 1.5, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

animate();
