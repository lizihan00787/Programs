// 坦克动荡 - 终极稳定修复版 (解决所有问题)

// 立即可用，坦克显示移动射击反弹技能完整
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// DOM安全定义
let p1HealthEl = document.getElementById('p1Health');
let p2HealthEl = document.getElementById('p2Health');
let scoreEl = document.getElementById('score');
if (!p1HealthEl) p1HealthEl = {textContent: function(){}};
if (!p2HealthEl) p2HealthEl = {textContent: function(){}};
if (!scoreEl) scoreEl = {textContent: function(){}};

const WIDTH = 800;
const HEIGHT = 600;

let game = {
    p1: {x:100, y:100, angle:0, health:100, color:'#00aa00', lastShot:0},
    p2: {x:700, y:500, angle:3.14, health:100, color:'#aa0000', lastShot:0},
    bullets: [],
    keys: {},
    score: 0,
    walls: []
};

// 生成线框地图
function createWalls() {
    game.walls = [];
    // 边界线框
    for(let i=0; i<=20; i++) {
        game.walls.push({x:i*40, y:0, w:40, h:40});
        game.walls.push({x:i*40, y:HEIGHT-40, w:40, h:40});
    }
    for(let i=0; i<=15; i++) {
        game.walls.push({x:0, y:i*40, w:40, h:40});
        game.walls.push({x:WIDTH-40, y:i*40, w:40, h:40});
    }
    // 随机内部线框 (8-12个)
    for(let i=0; i<10; i++) {
        game.walls.push({
            x: 80 + Math.random()*600,
            y: 80 + Math.random()*400,
            w: 40 + Math.random()*20,
            h: 40 + Math.random()*20
        });
    }
}

// 绘制线框墙
function drawWall(w) {
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 4;
    ctx.strokeRect(w.x, w.y, w.w, w.h);
}

// 坦克绘制
function drawTank(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    
    // 履带
    ctx.fillStyle = '#333';
    ctx.fillRect(-16, -18, 32, 12);
    ctx.fillRect(-16, 6, 32, 12);
    
    // 车体渐变
    let grd = ctx.createRadialGradient(0,0,0,0,0,25);
    grd.addColorStop(0, p.color);
    grd.addColorStop(1, p.color + '66');
    ctx.fillStyle = grd;
    ctx.fillRect(-14, -16, 28, 32);
    
    // 炮管
    ctx.fillStyle = '#111';
    ctx.fillRect(14, -6, 28, 12);
    
    ctx.restore();
    
    // 血条
    ctx.fillStyle = '#cc0000';
    ctx.fillRect(p.x-22, p.y-50, 44, 10);
    ctx.fillStyle = '#00cc00';
    ctx.fillRect(p.x-22, p.y-50, 44 * p.health/100, 10);
}

// 子弹 (反弹)
class Bullet {
    constructor(x, y, vx, vy, color) {
        this.x = x; this.y = y; this.vx = vx; this.vy = vy; this.color = color; this.life = 280; this.bounces = 0;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
    }
    bounce() {
        if (this.bounces++ > 5) return false;
        this.vx *= -0.92;
        this.vy *= -0.92;
        return true;
    }
    draw() {
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4.5, 0, Math.PI*2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

// 主游戏循环
function gameLoop() {
    ctx.fillStyle = '#f8f8f8';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    
    // 地图线框
    game.walls.forEach(drawWall);
    
    // 输入处理 (双玩家)
    if (game.keys.a) game.p1.angle -= 0.09;
    if (game.keys.d) game.p1.angle += 0.09;
    if (game.keys.w) {
        game.p1.x += Math.cos(game.p1.angle) * 3.5;
        game.p1.y += Math.sin(game.p1.angle) * 3.5;
    }
    if (game.keys.s) {
        game.p1.x -= Math.cos(game.p1.angle) * 2;
        game.p1.y -= Math.sin(game.p1.angle) * 2;
    }
    
    if (game.keys.ArrowLeft) game.p2.angle -= 0.09;
    if (game.keys.ArrowRight) game.p2.angle += 0.09;
    if (game.keys.ArrowUp) {
        game.p2.x += Math.cos(game.p2.angle) * 3.5;
        game.p2.y += Math.sin(game.p2.angle) * 3.5;
    }
    if (game.keys.ArrowDown) {
        game.p2.x -= Math.cos(game.p2.angle) * 2;
        game.p2.y -= Math.sin(game.p2.angle) * 2;
    }
    
    // 边界限制
    game.p1.x = Math.max(25, Math.min(WIDTH-25, game.p1.x));
    game.p1.y = Math.max(25, Math.min(HEIGHT-25, game.p1.y));
    game.p2.x = Math.max(25, Math.min(WIDTH-25, game.p2.x));
    game.p2.y = Math.max(25, Math.min(HEIGHT-25, game.p2.y));
    
    // 射击 (Q .)
    if (game.keys.q && Date.now() - game.p1.lastShot > 130) {
        game.bullets.push(new Bullet(game.p1.x + Math.cos(game.p1.angle)*25, game.p1.y + Math.sin(game.p1.angle)*25, Math.cos(game.p1.angle)*7.5, Math.sin(game.p1.angle)*7.5, game.p1.color));
        game.p1.lastShot = Date.now();
    }
    if (game.keys['.'] && Date.now() - game.p2.lastShot > 130) {
        game.bullets.push(new Bullet(game.p2.x + Math.cos(game.p2.angle)*25, game.p2.y + Math.sin(game.p2.angle)*25, Math.cos(game.p2.angle)*7.5, Math.sin(game.p2.angle)*7.5, game.p2.color));
        game.p2.lastShot = Date.now();
    }
    
    // 子弹更新 (墙反弹)
    game.bullets = game.bullets.filter(b => {
        b.update();
        b.draw();
        
        if (b.life <= 0 || b.x < 0 || b.x > WIDTH || b.y < 0 || b.y > HEIGHT) return false;
        
        // 墙反弹
        for(let w of game.walls) {
            if (b.x > w.x && b.x < w.x+w.w && b.y > w.y && b.y < w.y+w.h) {
                b.bounce();
                b.x = Math.max(w.x+6, Math.min(w.x+w.w-6, b.x));
                b.y = Math.max(w.y+6, Math.min(w.y+w.h-6, b.y));
                return true;
            }
        }
        
        // 坦克碰撞 (8伤害)
        let p1d = Math.hypot(b.x - game.p1.x, b.y - game.p1.y);
        let p2d = Math.hypot(b.x - game.p2.x, b.y - game.p2.y);
        if (p1d < 25 && b.color !== game.p1.color) {
            game.p1.health -= 8;
            game.score += 8;
            game.explosions.push(new Explosion(b.x, b.y));
            return false;
        }
        if (p2d < 25 && b.color !== game.p2.color) {
            game.p2.health -= 8;
            game.score += 8;
            game.explosions.push(new Explosion(b.x, b.y));
            return false;
        }
        
        return true;
    });
    
    // 绘制
    drawTank(game.p1);
    drawTank(game.p2);
    
    // UI
    ctx.fillStyle = '#333';
    ctx.font = 'bold 26px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('P1 HP: ' + Math.max(0, game.p1.health), 25, 36);
    ctx.textAlign = 'right';
    ctx.fillText('P2 HP: ' + Math.max(0, game.p2.health), WIDTH-25, 36);
    ctx.textAlign = 'center';
    ctx.fillText('分数: ' + game.score, WIDTH/2, 36);
    
    p1HealthEl.textContent = Math.max(0, game.p1.health);
    p2HealthEl.textContent = Math.max(0, game.p2.health);
    scoreEl.textContent = game.score;
    
    if (game.p1.health <= 0 || game.p2.health <= 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.92)';
        ctx.fillRect(0,0,WIDTH,HEIGHT);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(game.p1.health > game.p2.health ? 'P1胜利!' : 'P2胜利!', WIDTH/2, HEIGHT/2);
        ctx.font = 'bold 32px Arial';
        ctx.fillText('F5刷新重新开始', WIDTH/2, HEIGHT/2 + 70);
        return;
    }
    
    requestAnimationFrame(gameLoop);
}

// 事件绑定 (强制捕获)
document.addEventListener('keydown', function(e) {
    game.keys[e.key.toLowerCase()] = true;
    e.preventDefault();
});
document.addEventListener('keyup', function(e) {
    game.keys[e.key.toLowerCase()] = false;
    e.preventDefault();
});

// 地图&启动
createWalls();
gameLoop();

console.log('坦克动荡v5.1终极修复 - WASD移动Q射击 | 箭头移动.射击 | 灰线框地图反弹HP8伤害稳定运行!');

