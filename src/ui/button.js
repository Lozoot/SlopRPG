// A simple clickable text button that lights up on hover.
export function makeButton(scene, x, y, label, onClick, fontSize = '26px') {
  const button = scene.add
    .text(x, y, label, {
      fontFamily: 'Arial, sans-serif',
      fontSize,
      color: '#ffffff',
      backgroundColor: '#222222',
      padding: { x: 24, y: 10 },
    })
    .setOrigin(0.5)
    .setInteractive({ useHandCursor: true });

  button.on('pointerover', () => button.setBackgroundColor('#444444'));
  button.on('pointerout', () => button.setBackgroundColor('#222222'));
  button.on('pointerdown', onClick);
  return button;
}
