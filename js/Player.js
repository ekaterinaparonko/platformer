export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 40;
        this.vx = 0;
        this.vy = 0;
        this.speed = 200;
        this.jumpForce = -450;
        this.gravity = 800;
        this.onGround = false;
    }
}