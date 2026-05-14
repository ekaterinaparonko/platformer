export class InputHandler {
    constructor() {
        this.keys = {};
        
        this.keyMap = {
            'KeyW': ['w', 'ц'],
            'KeyA': ['a', 'ф'],
            'KeyD': ['d', 'в'],
            'KeyP': ['p', 'з'],
            'KeyR': ['r', 'к'],
            'Space': [' '],
            'ArrowUp': ['ArrowUp'],
            'ArrowDown': ['ArrowDown'],
            'ArrowLeft': ['ArrowLeft'],
            'ArrowRight': ['ArrowRight']
        };
        
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            this.keys[key] = true;
            this.keys[e.code] = true;
            
            const gameKeys = Object.keys(this.keyMap);
            if (gameKeys.includes(e.code)) {
                e.preventDefault();
                const mappedKeys = this.keyMap[e.code];
                mappedKeys.forEach(k => {
                    this.keys[k] = true;
                });
            }
        });
        
        window.addEventListener('keyup', (e) => {
            const key = e.key.toLowerCase();
            this.keys[key] = false;
            this.keys[e.code] = false;
            
            const gameKeys = Object.keys(this.keyMap);
            if (gameKeys.includes(e.code)) {
                const mappedKeys = this.keyMap[e.code];
                mappedKeys.forEach(k => {
                    this.keys[k] = false;
                });
            }
        });
    }

    isPressed(key) {
        return this.keys[key.toLowerCase()] === true;
    }

    reset() {
        this.keys = {};
    }
}