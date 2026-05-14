export class Renderer {
    constructor(game) {
        this.game = game;
    }

    draw(ctx) {
        ctx.clearRect(0, 0, this.game.canvas.width, this.game.canvas.height);

        ctx.save();
        ctx.translate(-this.game.camera.x, 0);

        this.drawPlatforms(ctx);
        this.drawSpikes(ctx);
        this.drawCoins(ctx);
        this.drawDoor(ctx);
        this.drawPlayer(ctx);

        ctx.restore();
    }

    drawPlatforms(ctx) {
        ctx.fillStyle = '#8B4513';
        for (const platform of this.game.level.platforms) {
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        }
    }

    drawCoins(ctx) {
        for (const coin of this.game.level.collectibles) {
            if (coin.collected) continue;
            ctx.beginPath();
            ctx.arc(coin.x, coin.y, coin.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#FFD700';
            ctx.fill();
            ctx.strokeStyle = '#B8860B';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    drawDoor(ctx) {
        ctx.fillStyle = this.game.allCoinsCollected ? '#00FF00' : '#006400';
        ctx.fillRect(this.game.level.door.x, this.game.level.door.y, this.game.level.door.width, this.game.level.door.height);
        ctx.fillStyle = '#FFD700';
        ctx.font = '20px Arial';
        ctx.fillText(this.game.allCoinsCollected ? '🚪' : '🔒', this.game.level.door.x + 5, this.game.level.door.y + 30);
    }

    drawPlayer(ctx) {
        ctx.fillStyle = '#FF4500';
        ctx.fillRect(this.game.player.x, this.game.player.y, this.game.player.width, this.game.player.height);
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.fillText('😎', this.game.player.x + 5, this.game.player.y + 25);
    }

    drawSpikes(ctx) {
        ctx.fillStyle = '#FF0000';
        for (const spike of this.game.level.spikes) {
            ctx.fillRect(spike.x, spike.y, spike.width, spike.height);
            
            ctx.fillStyle = '#CC0000';
            const toothWidth = 10;
            const numTeeth = Math.floor(spike.width / toothWidth);
            
            for (let i = 0; i < numTeeth; i++) {
                const tx = spike.x + i * toothWidth;
                const ty = spike.y;
                
                ctx.beginPath();
                ctx.moveTo(tx, ty);
                ctx.lineTo(tx + toothWidth / 2, ty - 8);
                ctx.lineTo(tx + toothWidth, ty);
                ctx.closePath();
                ctx.fill();
            }
            
            ctx.fillStyle = '#FF0000';
        }
    }
}