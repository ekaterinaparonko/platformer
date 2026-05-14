import { checkCollision, resolveCollision } from './Collision.js';

export class GameLogic {
    constructor(game) {
        this.game = game;
    }

    update(dt) {
        this.updatePlayerMovement();
        this.updatePlayerJump();
        this.applyPhysics(dt);
        this.constrainPlayerToWorld();
        this.checkFallDeath();
        this.handleCollisions();
        this.checkCoinCollection();
        this.checkSpikeCollisions();
        this.checkDoorEntry();
        this.updateCamera();
    }

    updatePlayerMovement() {
        this.game.player.vx = 0;

        if (this.game.input.isPressed('ArrowLeft') || this.game.input.isPressed('a') || this.game.input.isPressed('ф')) {
            this.game.player.vx = -this.game.player.speed;
        }

        if (this.game.input.isPressed('ArrowRight') || this.game.input.isPressed('d') || this.game.input.isPressed('в')) {
            this.game.player.vx = this.game.player.speed;
        }
    }

    updatePlayerJump() {
        const jumpPressed = this.game.input.isPressed(' ') || 
                            this.game.input.isPressed('w') || 
                            this.game.input.isPressed('ц') || 
                            this.game.input.isPressed('ArrowUp');
                            
        if (jumpPressed && this.game.player.onGround) {
            this.game.player.vy = this.game.player.jumpForce;
            this.game.player.onGround = false;
        }
    }

    applyPhysics(dt) {
        this.game.player.vy += this.game.player.gravity * dt;
        this.game.player.x += this.game.player.vx * dt;
        this.game.player.y += this.game.player.vy * dt;
    }

    constrainPlayerToWorld() {
        if (this.game.player.x < this.game.level.worldMinX) {
            this.game.player.x = this.game.level.worldMinX;
        }
        if (this.game.player.x + this.game.player.width > this.game.level.worldMaxX) {
            this.game.player.x = this.game.level.worldMaxX - this.game.player.width;
        }
    }

    checkFallDeath() {
        if (this.game.player.y > 700) {
            this.game.state = 'gameOver';
        }
    }

    handleCollisions() {
        let grounded = false;
        for (const platform of this.game.level.platforms) {
            if (checkCollision(this.game.player, platform)) {
                resolveCollision(this.game.player, platform);
                if (this.game.player.onGround) {
                    grounded = true;
                }
            }
        }
        this.game.player.onGround = grounded;
    }

    checkCoinCollection() {
        for (const coin of this.game.level.collectibles) {
            if (coin.collected) continue;
            const dx = (this.game.player.x + this.game.player.width / 2) - coin.x;
            const dy = (this.game.player.y + this.game.player.height / 2) - coin.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < coin.radius + 15) {
                coin.collected = true;
                this.game.score += 10;
                this.game.checkAllCoinsCollection();
            }
        }
    }

    checkDoorEntry() {
        const door = this.game.level.door;
        if (
            this.game.player.x + this.game.player.width > door.x &&
            this.game.player.x < door.x + door.width &&
            this.game.player.y + this.game.player.height > door.y &&
            this.game.player.y < door.y + door.height
        ) {
            if (this.game.allCoinsCollected) {
                this.game.advanceLevel();
            } else {
                this.game.showLockedDoorMessage();
            }
        }
    }

    updateCamera() {
        let targetX = this.game.player.x - this.game.canvas.width / 2 + this.game.player.width / 2;
        targetX = Math.max(this.game.level.worldMinX, Math.min(targetX, this.game.level.worldMaxX - this.game.canvas.width));
        this.game.camera.x += (targetX - this.game.camera.x) * 0.1;
    }

    checkSpikeCollisions() {
        for (const spike of this.game.level.spikes) {
            const playerLeft = this.game.player.x;
            const playerRight = this.game.player.x + this.game.player.width;
            const playerTop = this.game.player.y;
            const playerBottom = this.game.player.y + this.game.player.height;
            
            const spikeLeft = spike.x;
            const spikeRight = spike.x + spike.width;
            const spikeTop = spike.y;
            const spikeBottom = spike.y + spike.height;
            
            if (
                playerLeft < spikeRight &&
                playerRight > spikeLeft &&
                playerTop < spikeBottom &&
                playerBottom > spikeTop
            ) {
                this.game.state = 'gameOver';
                return;
            }
        }
    }
}