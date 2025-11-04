const block = document.querySelector('.block');

const heartPositions = [
  [4,1],[5,1],[6,1],[7,1],[8,1],
  [3,2],[9,2],
  [2,3],[10,3],
  [1,4],[11,4],
  [2,5],[10,5],
  [3,6],[9,6],
  [4,7],[5,7],[6,7],[7,7],[8,7]
];

heartPositions.forEach(([x, y], i) => {
  setTimeout(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = `${x * 25}px`;
    heart.style.top = `${y * 25}px`;
    block.appendChild(heart);
  }, i * 100);
});
