export class InputManager {
    constructor(game) {
        this.game = game;
    }

    handleInput() {
        this.handlePauseInput();
        this.handleRestartInput();
    }

    handlePauseInput() {
        if (this.game.state === 'playing' || this.game.state === 'paused') {
            if ((this.game.input.isPressed('p') || this.game.input.isPressed('з')) && !this.game.pauseCooldown) {
                this.game.pauseCooldown = true;
                if (this.game.state === 'playing') {
                    this.game.state = 'paused';
                } else if (this.game.state === 'paused') {
                    this.game.state = 'playing';
                    this.game.lastTime = performance.now();
                }
            }
            if (!this.game.input.isPressed('p') && !this.game.input.isPressed('з')) {
                this.game.pauseCooldown = false;
            }
        }
    }

    handleRestartInput() {
        if ((this.game.input.isPressed('r') || this.game.input.isPressed('к')) && !this.game.restartCooldown) {
            this.game.restartCooldown = true;
            this.game.restart();
        }
        if (!this.game.input.isPressed('r') && !this.game.input.isPressed('к')) {
            this.game.restartCooldown = false;
        }
    }
}