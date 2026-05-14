export class UIManager {
    constructor(game) {
        this.game = game;
    }

    draw(ctx) {
        this.drawHUD(ctx);
        
        if (this.game.showMessage) {
            this.drawMessage(ctx);
        }
        
        if (this.game.state === 'paused') {
            this.drawPauseScreen(ctx);
        }
        
        if (this.game.state === 'gameOver') {
            this.drawGameOverScreen(ctx);
        }
    }

    drawHUD(ctx) {
        ctx.fillStyle = '#000000';
        ctx.font = '18px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Счет: ${this.game.score}`, 20, 40);
        ctx.fillText(`Уровень: ${this.game.currentLevelNumber}`, 20, 70);
        
        const collected = this.game.level.collectibles.filter(c => c.collected).length;
        const total = this.game.level.collectibles.length;
        ctx.fillText(`Монет собрано: ${collected}/${total}`, 20, 100);
    }

    drawMessage(ctx) {
        ctx.font = '20px Arial';
        ctx.textAlign = 'center';
        const textWidth = ctx.measureText(this.game.showMessage).width;
        const padding = 20;
        const boxWidth = textWidth + padding * 2;
        const boxHeight = 40;
        const boxX = this.game.canvas.width / 2 - boxWidth / 2;
        const boxY = this.game.canvas.height / 2 + 50;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
        ctx.fillStyle = '#FFD700';
        ctx.fillText(this.game.showMessage, this.game.canvas.width / 2, boxY + boxHeight / 2 + 7);
        ctx.textAlign = 'left';
    }

    drawPauseScreen(ctx) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height);
        ctx.fillStyle = '#ffffff';
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('ПАУЗА', this.game.canvas.width / 2, this.game.canvas.height / 2);
        ctx.textAlign = 'left';
    }

    drawGameOverScreen(ctx) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height);
        ctx.fillStyle = '#ffffff';
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        const message = this.game.currentLevelNumber > 3 ? 'ПОБЕДА!' : 'ИГРА ОКОНЧЕНА';
        ctx.fillText(message, this.game.canvas.width / 2, this.game.canvas.height / 2 - 20);
        ctx.fillText('Нажми R для рестарта', this.game.canvas.width / 2, this.game.canvas.height / 2 + 30);
        ctx.textAlign = 'left';
    }
}