// Skills system for Tank Rumble

class Skill {
    constructor(type, x, y, ownerColor) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.ownerColor = ownerColor;
        this.ttl = 300; // frames
        this.size = 15;
    }

    update() {
        this.ttl--;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.type === 'shield') {
            ctx.strokeStyle = this.ownerColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.stroke();
        } else if (this.type === 'rapidfire') {
            ctx.fillStyle = this.ownerColor;
            ctx.beginPath();
            ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // Apply effect to tank
    apply(tank) {
        if (this.type === 'shield') tank.shielded = true;
        if (this.type === 'rapidfire') tank.rapidFire = 180; // frames
    }
}

// Power-up pickup (static)
class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.size = 12;
        this.collected = false;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = this.type === 'shield' ? '#00ffff' : '#ffff00';
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
    }
}

