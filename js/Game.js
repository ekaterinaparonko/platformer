import { Player } from './Player.js';
import { InputHandler } from './InputHandler.js';
import { Level } from './Level.js';
import { Renderer } from './Renderer.js';
import { UIManager } from './UIManager.js';
import { GameLogic } from './GameLogic.js';
import { InputManager } from './InputManager.js';
import { LEVELS } from './LevelConfig.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.input = new InputHandler();
        this.score = 0;
        this.currentLevelNumber = 1;
        this.state = 'playing';
        this.camera = { x: 0, y: 0 };
        this.player = null;
        this.level = null;
        this.pauseCooldown = false;
        this.restartCooldown = false;
        this.allCoinsCollected = false;
        this.showMessage = '';
        this.messageTimer = 0;
        this.lastTime = 0;
        
        this.renderer = new Renderer(this);
        this.uiManager = new UIManager(this);
        this.gameLogic = new GameLogic(this);
        this.inputManager = new InputManager(this);
    }

    start() {
        this.loadLevel(this.currentLevelNumber);
        this.lastTime = performance.now();
        this.loop = this.gameLoop.bind(this);
        requestAnimationFrame(this.loop);
    }

    loadLevel(number) {
        this.level = new Level(number);
        this.player = new Player(this.level.playerStart.x, this.level.playerStart.y);
        this.camera.x = this.player.x - this.canvas.width / 2 + this.player.width / 2;
        this.allCoinsCollected = false;
        this.showMessage = '';
        this.messageTimer = 0;
    }

    gameLoop(timestamp) {
        const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05);
        this.lastTime = timestamp;

        this.inputManager.handleInput();

        if (this.state === 'playing') {
            this.gameLogic.update(dt);
        }

        if (this.messageTimer > 0) {
            this.messageTimer -= dt;
            if (this.messageTimer <= 0) {
                this.showMessage = '';
            }
        }

        this.renderer.draw(this.ctx);
        this.uiManager.draw(this.ctx);
        requestAnimationFrame(this.loop);
    }

    checkAllCoinsCollection() {
        const allCollected = this.level.collectibles.every(coin => coin.collected);
        if (allCollected && !this.allCoinsCollected) {
            this.allCoinsCollected = true;
            this.showMessage = 'Все монеты собраны! Дверь открыта!';
            this.messageTimer = 2;
        }
        this.allCoinsCollected = allCollected;
    }

    showLockedDoorMessage() {
        if (!this.showMessage) {
            this.showMessage = 'Соберите все монеты, чтобы открыть дверь!';
            this.messageTimer = 2;
        }
    }

    advanceLevel() {
        const totalLevels = LEVELS.length;
        if (this.currentLevelNumber < totalLevels) {
            this.currentLevelNumber++;
            this.loadLevel(this.currentLevelNumber);
        } else {
            this.state = 'gameOver';
        }
    }

    restart() {
        this.score = 0;
        this.currentLevelNumber = 1;
        this.loadLevel(1);
        this.state = 'playing';
        this.lastTime = performance.now();
        this.input.reset();
        this.pauseCooldown = false;
        this.restartCooldown = true;
    }
}