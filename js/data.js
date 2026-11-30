/* Задачи и шпаргалки.
   Теперь данные загружаются из data.json.
   Этот файл остается только для хранения статических ресурсов (SVG). */

const SVG = {
  squareHalf: `<svg viewBox="0 0 220 150" role="img" aria-label="Квадрат, разрезанный пополам">
    <rect x="50" y="10" width="120" height="120" class="fig"/>
    <line x1="50" y1="70" x2="170" y2="70" class="cut"/>
    <text x="110" y="146" class="lbl">6 см</text></svg>`,
  grid3: `<svg viewBox="0 0 160 160" role="img" aria-label="Клетчатое поле 3 на 3">
    <rect x="20" y="20" width="120" height="120" class="fig"/>
    <line x1="60" y1="20" x2="60" y2="140" class="ln"/><line x1="100" y1="20" x2="100" y2="140" class="ln"/>
    <line x1="20" y1="60" x2="140" y2="60" class="ln"/><line x1="20" y1="100" x2="140" y2="100" class="ln"/></svg>`,
  triangles: `<svg viewBox="0 0 220 165" role="img" aria-label="Треугольник с двумя отрезками из верхней вершины">
    <polygon points="110,12 12,150 208,150" class="fig"/>
    <line x1="110" y1="12" x2="80" y2="150" class="ln"/>
    <line x1="110" y1="12" x2="150" y2="150" class="ln"/>
    <circle cx="110" cy="12" r="4" class="dot"/><circle cx="12" cy="150" r="4" class="dot"/>
    <circle cx="80" cy="150" r="4" class="dot"/><circle cx="150" cy="150" r="4" class="dot"/>
    <circle cx="208" cy="150" r="4" class="dot"/></svg>`,
  stairs: `<svg viewBox="0 0 220 165" role="img" aria-label="Фигура-лесенка шириной 8 см и высотой 6 см">
    <polygon points="40,130 40,10 80,10 80,40 120,40 120,70 160,70 160,100 200,100 200,130" class="fig"/>
    <text x="120" y="152" class="lbl">8 см</text>
    <text x="20" y="75" class="lbl" transform="rotate(-90 20 75)">6 см</text></svg>`,
  board: (() => {
    let s = `<svg viewBox="0 0 176 176" role="img" aria-label="Шахматная доска без двух угловых клеток">`;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x = 8 + c * 20, y = 8 + r * 20;
      const removed = (r === 7 && c === 0) || (r === 0 && c === 7);
      const dark = (r + c) % 2 === 1;
      if (removed) s += `<rect x="${x}" y="${y}" width="20" height="20" class="hole"/><text x="${x + 10}" y="${y + 15}" class="x">✕</text>`;
      else s += `<rect x="${x}" y="${y}" width="20" height="20" class="${dark ? 'cd' : 'cl'}"/>`;
    }
    return s + `<rect x="8" y="8" width="160" height="160" class="frame"/></svg>`;
  })(),
  strips: `<svg viewBox="0 0 170 150" role="img" aria-label="Квадрат, разрезанный на три полосы">
    <rect x="25" y="10" width="120" height="120" class="fig"/>
    <line x1="65" y1="10" x2="65" y2="130" class="cut"/>
    <line x1="105" y1="10" x2="105" y2="130" class="cut"/></svg>`
};
