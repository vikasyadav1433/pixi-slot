import * as PIXI from 'pixi.js';

// Create app (Pixi v8 syntax)
const app = new PIXI.Application();
await app.init({
  width: 800,
  height: 600,
  background: '#1a1a1a'
});

document.body.appendChild(app.canvas);
function makeFruit(color, emoji) {
  const g = new PIXI.Graphics();
  g.beginFill(color);
  g.drawRoundedRect(0, 0, 150, 150, 20);
  g.endFill();

  const base = app.renderer.generateTexture(g);

  const sprite = new PIXI.Sprite(base);
  const text = new PIXI.Text(emoji, {
    fontSize: 80,
    anchor: 0.5
  });
  text.x = 75;
  text.y = 75;

  const container = new PIXI.Container();
  container.addChild(sprite);
  container.addChild(text);

  return app.renderer.generateTexture(container);
}
// --------------------------------------------------
// Generate simple colored symbols (no assets needed)
// --------------------------------------------------
function makeSymbol(color) {
  const g = new PIXI.Graphics();
  g.beginFill(color);
  g.drawRect(0, 0, 150, 150);
  g.endFill();
  return app.renderer.generateTexture(g);
}

const textures = [
  makeFruit(0xff4d4d, "🍒"), // Cherry
  makeFruit(0xffe066, "🍋"), // Lemon
  makeFruit(0x9b59b6, "🍇"), // Grapes
  makeFruit(0xff6b81, "🍉"), // Watermelon
  makeFruit(0xffa500, "🍊"), // Orange
  makeFruit(0x7ed957, "🍏")  // Apple
];

// --------------------------------------------------
// Simple Reel class
// --------------------------------------------------
class Reel {
  constructor(x, y) {
    this.container = new PIXI.Container();
    this.container.x = x;
    this.container.y = y;

    this.symbolSize = 150;
    this.symbols = [];

    for (let i = 0; i < 3; i++) {
      const sprite = new PIXI.Sprite(textures[Math.floor(Math.random() * textures.length)]);
      sprite.y = i * this.symbolSize;
      sprite.width = this.symbolSize;
      sprite.height = this.symbolSize;
      this.container.addChild(sprite);
      this.symbols.push(sprite);
    }

    this.speed = 0;
    this.spinning = false;
  }

  spin() {
    this.speed = 25;
    this.spinning = true;

    setTimeout(() => {
      this.spinning = false;
    }, 1000 + Math.random() * 500);
  }

  update() {
    if (!this.spinning && this.speed <= 0) return;

    this.speed *= 0.95;

    for (let s of this.symbols) {
      s.y += this.speed;

      if (s.y >= this.symbolSize * 3) {
        s.y -= this.symbolSize * 3;
        s.texture = textures[Math.floor(Math.random() * textures.length)];
      }
    }
  }
}

// --------------------------------------------------
// Create reels
// --------------------------------------------------
const reels = [];
for (let i = 0; i < 3; i++) {
  const reel = new Reel(100 + i * 160, 100);
  reels.push(reel);
  app.stage.addChild(reel.container);
}

// --------------------------------------------------
// Spin button
// --------------------------------------------------
const spinButton = new PIXI.Text('SPIN', {
  fill: '#ffffff',
  fontSize: 40
});
spinButton.x = 350;
spinButton.y = 500;
spinButton.interactive = true;
spinButton.buttonMode = true;
app.stage.addChild(spinButton);

spinButton.on('pointerdown', () => {
  reels.forEach(r => r.spin());
});

// --------------------------------------------------
// Game loop
// --------------------------------------------------
app.ticker.add(() => {
  reels.forEach(r => r.update());
});
