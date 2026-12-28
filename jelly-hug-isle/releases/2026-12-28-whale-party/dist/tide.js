/* One state is a square in row-major order. Lowercase fruit moves,
   uppercase fruit is frozen, # is a rock and * is a brittle cookie. */
const Tide = (() => {
  'use strict';
  const lanes = new Map();
  function getLanes(n, direction) {
    const key = n * 4 + direction;
    if (lanes.has(key)) return lanes.get(key);
    const lines = [];
    for (let outer = 0; outer < n; ++outer) {
      const line = [];
      for (let step = 0; step < n; ++step) {
        const inner = direction === 1 || direction === 2 ? n - 1 - step : step;
        line.push(direction % 2 ? outer * n + inner : inner * n + outer);
      }
      lines.push(line);
    }
    lanes.set(key, lines);
    return lines;
  }
  const fruit = c => c >= 'a' && c <= 'f';
  const frozen = c => c >= 'A' && c <= 'F';
  const cleared = board => !/[a-fA-F]/.test(board);
  const colors = board => new Set(board.toLowerCase().match(/[a-f]/g) || []).size;
  function slide(start, direction, trace) {
    const lines = getLanes(Math.sqrt(start.length), direction);
    let board = start;
    for (;;) {
      const next = Array(start.length).fill('.');
      const count = [0,0,0,0,0,0];
      const motion = trace ? [] : null;
      const broken = [];
      const popped = [];
      for (const line of lines) {
        let tail = -1;
        for (let k = 0; k < line.length; k++) {
          const index = line[k];
          const type = board[index];
          if (type === '.') continue;
          if (!fruit(type)) {
            tail = k;
            next[index] = type;
            if (frozen(type)) ++count[type.charCodeAt(0) - 65];
            continue;
          }
          if (tail >= 0 && next[line[tail]] === '*') broken.push(line[tail]);
          if (tail < 0 || next[line[tail]] !== type) {
            next[line[++tail]] = type;
            ++count[type.charCodeAt(0) - 97];
          }
          if (motion) motion.push({from:index, to:line[tail], type});
        }
      }
      for (const index of broken) next[index] = '.';
      if (count.includes(1)) {
        for (let index = 0; index < next.length; ++index) {
          const type = next[index];
          if (fruit(type) && count[type.charCodeAt(0) - 97] === 1) {
            popped.push(index);
            next[index] = '.';
          }
        }
      }
      if (popped.length) {
        for (let i = 0; i < next.length; ++i) {
          if (frozen(next[i])) next[i] = next[i].toLowerCase();
        }
      }
      const result = next.join('');
      if (trace) trace.push({before:board, after:result, motion, popped, broken});
      if (!popped.length || cleared(result)) return result;
      board = result;
    }
  }
  // Each edge is one player move, even when that swipe causes several waves.
  function solve(start, limit = 30000) {
    if (cleared(start)) return '';
    const queue = [start], paths = [''];
    const seen = new Set(queue);
    for (let i = 0; i < queue.length && i < limit; i++) {
      for (let direction = 0; direction < 4; direction++) {
        const next = slide(queue[i], direction);
        if (seen.has(next)) continue;
        if (cleared(next)) return paths[i] + direction;
        seen.add(next);
        queue.push(next);
        paths.push(paths[i] + direction);
      }
    }
    return null;
  }
  function rotate(board) {
    const n = Math.sqrt(board.length);
    let output = '';
    for (let x = 0; x < n; x++) {
      for (let y = n - 1; y >= 0; y--) output += board[y*n+x];
    }
    return output;
  }
  function reflect(board) {
    const n = Math.sqrt(board.length);
    let output = '';
    for (let i = 0; i < board.length; i+=n) output += [...board.slice(i,i+n)].reverse().join('');
    return output;
  }
  return {fruit, frozen, cleared, colors, slide, solve, rotate, reflect};
})();
if (typeof module === 'object' && module.exports) module.exports = Tide;
