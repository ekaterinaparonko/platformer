import { Platform } from './Platform.js';
import { Collectible } from './Collectible.js';
import { Spike } from './Spike.js';
import { LEVELS } from './LevelConfig.js';

export class Level {
    constructor(number) {
        this.number = number;
        this.platforms = [];
        this.collectibles = [];
        this.spikes = [];
        this.door = { x: 0, y: 0, width: 40, height: 50 };
        this.playerStart = { x: 50, y: 300 };
        this.worldMinX = 0;
        this.worldMaxX = 1100;
        
        if (number <= LEVELS.length) {
            this.loadFromConfig(LEVELS[number - 1]);
        } else {
            this.generateRandomLevel();
        }
    }

    loadFromConfig(config) {
        this.worldMinX = config.worldMinX;
        this.worldMaxX = config.worldMaxX;
        this.playerStart = { ...config.playerStart };
        this.door = { ...config.door };
        
        for (const platConfig of config.platforms) {
            this.platforms.push(new Platform(platConfig.x, platConfig.y, platConfig.width, platConfig.height));
        }
        
        for (const coinConfig of config.collectibles) {
            this.collectibles.push(new Collectible(coinConfig.x, coinConfig.y));
        }
        
        for (const spikeConfig of config.spikes) {
            this.spikes.push(new Spike(spikeConfig.x, spikeConfig.y, spikeConfig.width, spikeConfig.height));
        }
    }

    generateRandomLevel() {
        const levelWidth = 1000 + this.number * 200;
        this.worldMinX = 0;
        this.worldMaxX = levelWidth;
        
        this.platforms.push(new Platform(0, 580, levelWidth, 20));
        this.platforms.push(new Platform(0, 0, 20, 600));
        this.platforms.push(new Platform(levelWidth - 20, 0, 20, 600));
        
        const numPlatforms = 5 + this.number;
        const spacing = levelWidth / (numPlatforms + 1);
        
        for (let i = 1; i <= numPlatforms; i++) {
            const x = spacing * i;
            const y = 300 + Math.sin(i * 1.5) * 150;
            this.platforms.push(new Platform(x - 40, y, 80, 20));
            
            if (i % 2 === 0) {
                this.collectibles.push(new Collectible(x, y - 40));
            }
        }
        
        const numSpikes = 2 + Math.floor(this.number / 2);
        for (let i = 0; i < numSpikes; i++) {
            const x = 200 + (i * levelWidth) / numSpikes;
            this.spikes.push(new Spike(x, 565, 60 + Math.random() * 80, 15));
        }
        
        this.door = { x: levelWidth - 150, y: 530, width: 40, height: 50 };
        this.playerStart = { x: 50, y: 500 };
    }
}