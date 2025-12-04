// =========================================================
// Linha do tempo arrastável (mouse drag)
// =========================================================

const timeline = document.querySelector('.timeline-horizontal');

let isDown = false;
let startX;
let scrollLeft;

timeline.addEventListener('mousedown', e => {
  isDown = true;
  startX = e.pageX - timeline.offsetLeft;
  scrollLeft = timeline.scrollLeft;
});

timeline.addEventListener('mouseleave', () => isDown = false);
timeline.addEventListener('mouseup', () => isDown = false);

timeline.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - timeline.offsetLeft;
  timeline.scrollLeft = scrollLeft - (x - startX) * 2;
});

/* cursor colorido - código corrigido */

const app = TubesCursor(
  document.getElementById('canvas'),
  {
    tubes: {
      colors: ['#f967fb', '#53bc28', '#6958d5'],
      lights: {
        intensity: 200,
        colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5']
      }
    }
  }
);
