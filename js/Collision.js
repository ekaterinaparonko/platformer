export function checkCollision(player, platform) {
    return (
        player.x < platform.x + platform.width &&
        player.x + player.width > platform.x &&
        player.y < platform.y + platform.height &&
        player.y + player.height > platform.y
    );
}

export function resolveCollision(player, platform) {
    const overlapLeft = (player.x + player.width) - platform.x;
    const overlapRight = (platform.x + platform.width) - player.x;
    const overlapTop = (player.y + player.height) - platform.y;
    const overlapBottom = (platform.y + platform.height) - player.y;

    const minOverlapX = Math.min(overlapLeft, overlapRight);
    const minOverlapY = Math.min(overlapTop, overlapBottom);

    if (minOverlapX < minOverlapY) {
        if (overlapLeft < overlapRight) {
            player.x = platform.x - player.width;
        } else {
            player.x = platform.x + platform.width;
        }
        player.vx = 0;
    } else {
        if (overlapTop < overlapBottom) {
            player.y = platform.y - player.height;
            player.vy = 0;
            player.onGround = true;
        } else {
            player.y = platform.y + platform.height;
            player.vy = 0;
        }
    }
}
