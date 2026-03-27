// Simple destructible terrain for Tank Rumble

class TerrainBlock {
    constructor(x, y, size = 30) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.health = 3; // hits to destroy
        this.color = '#8B4513';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
        if (this.health < 3) {
            ctx.fillStyle = 'rgba(255,255,255,0.3)';
            ctx.fillRect(this.x, this.y, this.size, this.size);
        }
    }

    hit() {
        this.health--;
        if (this.health <= 0) return true; // destroyed
        this.color = '#A0522D'; // lighter when damaged
        return false;
    }
}

// Generate random terrain
function generateTerrain(numBlocks = 15) {
    const blocks = [];
    for (let i = 0; i < numBlocks; i++) {
        let x, y;
        do {
            x = Math.random() * (WIDTH - 60) + 30;
            y = Math.random() * (HEIGHT - 60) + 30;
        } while (blocks.some(b => Math.hypot(b.x - x, b.y - y) < 60));
        blocks.push(new TerrainBlock(x, y));
    }
    return blocks;
}

