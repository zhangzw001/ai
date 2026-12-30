'use strict';

// Each order stores one full-length solution. The active end is always the last cell of the noodle.
const Kitchen = (() => {
  function prepare(order) {
    const {size, route, pivot, gates} = order;
    const spaces = new Set(route);
    const opposite = i => size * size - 1 - i;
    if (order.twin) for (const v of route) spaces.add(opposite(v));
    const force = new Map();
    for (const v of order.ice || []) {
      force.set(v,0);
      if (order.twin) force.set(opposite(v),0);
    }
    for (const [v,direction] of order.arrows || []) {
      force.set(v,direction);
      if (order.twin) force.set(opposite(v),-direction);
    }
    const neighbors = Array.from({length: size * size}, (_, i) => {
      const result = [];
      if (i % size > 0) result.push(i - 1);
      if (i % size < size - 1) result.push(i + 1);
      if (i >= size) result.push(i - size);
      if (i < size * (size - 1)) result.push(i + size);
      return result.filter(v => spaces.has(v));
    });
    const destination = [];
    if (gates.length) {
      destination[gates[0]] = gates[1];
      destination[gates[1]] = gates[0];
    }
    return {...order, spaces, neighbors, destination, opposite, force, start: route[pivot], end: route.at(-1), dual: pivot > 0};
  }

  function special(dateStamp) {
    // Rotate through a separate menu of boards, then reflect and rotate them for the next service.
    const day = Math.floor(Date.parse(dateStamp + 'T00:00:00Z') / 86400000);
    const source = SPECIALS[day % SPECIALS.length];
    const transform = Math.floor(day / SPECIALS.length) % 8;
    const n = source.size;
    function turn(i) {
      let x = i % n, y = Math.floor(i / n);
      if (transform & 4) x = n - 1 - x;
      for (let t = 0; t < transform % 4; t++) [x, y] = [n - 1 - y, x];
      return y * n + x;
    }
    return {...source, route: source.route.map(turn), fish: source.fish.map(turn), gates: source.gates.map(turn)};
  }

  // A mirrored order stores only the leading path. Either cat can take a pickup.
  const matches = (b,x,v) => v != null && (x === v || b.twin && x === b.opposite(v));
  const covered = (b,path,v) => v != null && (path.includes(v) || (b.twin && path.includes(b.opposite(v))));
  const countFish = (b,path) => b.fish.filter(v => covered(b,path,v)).length;
  const unlocked = (b,path) => b.bell == null || covered(b,path,b.bell);
  const atBowl = (b,v) => matches(b,v,b.end);
  function retract(b, path) {
    if (path.at(-1) === b.start || path.length<=1) return null;
    let cut=path.length-(b.gates.includes(path.at(-1))?2:1);
    while (cut>1 && b.force.has(path[cut-1])) cut--;
    return path.slice(0,cut);
  }
  function adjacent(n,a,v) {
    return v>=0 && v<n*n && Math.abs(a%n - v%n)+Math.abs(Math.floor(a/n)-Math.floor(v/n))===1;
  }
  function move(b, path, target) {
    const head = path.at(-1);
    if (atBowl(b,head) || head === target) return null;
    const shorter = retract(b,path);
    if (target === path.at(-2) || (shorter && (target === shorter.at(-1) || path.indexOf(target)>=shorter.length))) {
      return shorter ? {path: shorter, kind: 'back'} : {error: 'tail'};
    }
    if (target < 0 || target >= b.size ** 2) return null;
    if (!adjacent(b.size,head,target)) return {error: 'far'};
    const next=path.slice();
    let v=target;
    // Entering a chute commits the entire slide or none of it. It is also one undo step.
    while (true) {
      const from=next.at(-1);
      if (!adjacent(b.size,from,v) || !b.spaces.has(v)) return {error: v===target?'box':'skid'};
      if (covered(b,next,v)) return {error:v===target?'cross':'skid'};
      if (matches(b,v,b.door) && !unlocked(b,next)) return {error:'door'};
      if (b.force.has(v)) {
        next.push(v);
        v+=b.force.get(v) || (v-from);
        continue;
      }
      const fish=b.fish.findIndex(f=>matches(b,v,f));
      if (atBowl(b,v)) {
        if (!unlocked(b,next)) return {error:'bell'};
        if (countFish(b,next)<b.fish.length) return {error:'hungry'};
      }
      if (b.order && fish!==-1 && fish!==countFish(b,next)) return {error:'order'};
      next.push(v);
      if (b.gates.includes(v)) return {path: [...next,b.destination[v]], kind:'warp'};
      let kind='step';
      if(atBowl(b,v)) kind='finish';
      else if(fish!==-1) kind='eat';
      else if(matches(b,v,b.bell)) kind='bell';
      else if(v===b.shrimp) kind='shrimp';
      return {path:next,kind,slide:next.length-path.length-1};
    }
  }

  function canonical(b, path) {
    const {route} = b;
    const first = route.indexOf(path[0]);
    let direction = path.length === 1 ? (b.dual ? -1 : 1) : Math.sign(route.indexOf(path[1]) - first);
    if (path.some((x,i) => route[first + i * direction] !== x)) return null;
    const headIndex = first + (path.length - 1) * direction;
    if (b.dual && (direction === -1 && headIndex === 0 || direction === 1 && first > 0)) return {kind:'flip'};
    return {kind:'move', target: route[headIndex + direction]};
  }

  // Grow the existing noodle to a complete path. All growth at the far end can
  // be done in one run because two-ended orders have no numbered fish.
  // Explore complete moves so that hints respect forced turns and the second body.
  function trace(b,path,budget,mayFlip) {
    if (--budget.left < 0) return null;
    const head=path.at(-1);
    for (const target of b.neighbors[head]) {
      if (covered(b,path,target)) continue;
      const step=move(b,path,target);
      if (!step?.path || step.kind==='back') continue;
      if (step.kind==='finish') {
        if (step.path.length===b.route.length) return {kind:'move',target};
        continue;
      }
      if (trace(b,step.path,budget,mayFlip)) return {kind:'move',target};
    }
    if (mayFlip && path.length>1 && trace(b,path.slice().reverse(),budget,false)) return {kind:'flip'};
    return null;
  }

  function solve(b, path, budget) {
    const easy = canonical(b, path);
    if (easy) return easy;
    if (b.twin || b.force.size || b.bell!=null) return trace(b,path,budget,b.dual);
    const used = new Uint8Array(b.size * b.size);
    for (const x of path) used[x] = 1;
    const orderIndex = new Int8Array(b.size ** 2).fill(-1);
    b.fish.forEach((v,i) => orderIndex[v] = i);
    const {neighbors, destination, end} = b;
    const cells = b.route;
    function search(head, tail, length, taken, canSwitch, firstStep) {
      if (--budget.left < 0) return null;
      if (head === end) return length === cells.length ? firstStep : null;
      for (const v of cells) {
        if (used[v] || v === end) continue;
        // A free interior tile needs two neighbors. A free tail can be an endpoint.
        let ways = destination[v] == null ? 0 : 1;
        for (const w of neighbors[v]) if (!used[w] || w === head || (canSwitch && w === tail)) ways++;
        if (ways < (canSwitch ? 1 : 2)) return null;
      }
      for (const v of neighbors[head]) {
        if (used[v] || v === end && length + 1 < cells.length) continue;
        const isFish = orderIndex[v] !== -1;
        if (b.order && isFish && orderIndex[v] !== taken) continue;
        const next = destination[v] ?? v;
        used[v] = used[next] = 1;
        const solution = search(next, tail, length + (next === v ? 1 : 2), taken + Number(isFish), canSwitch,
          firstStep || {kind:'move',target:v});
        used[v] = used[next] = 0;
        if (solution) return solution;
      }
      if (canSwitch && head !== tail) return search(tail, head, length, taken, false, firstStep || {kind:'flip'});
      return null;
    }
    return search(path.at(-1), path[0], path.length, countFish(b,path), b.dual, null);
  }

  function hint(b, path) {
    const budget = {left: b.twin || b.force.size || b.bell!=null ? 7200 : 28000};
    const choice = solve(b, path, budget);
    if (choice) return choice;
    let before = path;
    for (let k = 1; k <= path.length; k++) {
      before = retract(b, before);
      if (!before) break;
      if (solve(b, before, budget)) return {kind:'rewind', path:before, count:k};
    }
    return {kind:'restart'};
  }
  return {prepare, special, countFish, covered, unlocked, atBowl, retract, move, hint};
})();
