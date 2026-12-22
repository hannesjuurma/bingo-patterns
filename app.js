"use strict";

/* Bingo mustrid: shows which bingo patterns are still in the game.
   No build step and no libraries. Contents:
     1. Words      2. Shapes      3. State and saving      4. Game actions
     5. Layout     6. Views       7. Celebration           8. Clicks, keys, windows */

/* ===== 1. Words ===== */

const WORDS = {
  et: {
    title: "Bingo mustrid",
    undo: "Võta tagasi",
    edit: "Muuda",
    popOut: "Ujuv aken",
    won: "Läinud",
    wonBig: "Läinud!",
    skip: "Jätka",
    next: "Järgmine mäng",
    open: (n) =>
      n === 0
        ? "Kõik on läinud!"
        : n === 1
          ? "1 muster mängus"
          : `${n} mustrit mängus`,
    left: (n) => (n === 1 ? "1 võit jäänud" : `${n} võitu jäänud`),
    count: (n) => (n === 1 ? "1 muster" : `${n} mustrit`),
    mark: "Märgi võit",
    reopen: "Too tagasi mängu",
    setup: "Mängu mustrid",
    howMany: "Mitu võitu",
    addPattern: "Lisa muster",
    drawOwn: "Joonista ise",
    done: "Valmis",
    start: "Alusta mängu",
    back: "Tagasi mängu",
    newGame: "Uus mäng",
    reset: "Taasta algsed mustrid",
    sure: "Kas oled kindel?",
    sureShort: "Kindel?",
    newP: "Uus muster",
    editP: "Muuda mustrit",
    cancel: "Loobu",
    name: "Mustri nimi",
    move: "Liiguta",
    moveLeft: "Vasakule",
    moveRight: "Paremale",
    moveUp: "Üles",
    moveDown: "Alla",
    turn: "Pööra",
    copy: "Dubleeri",
    exact: "Täpselt siin",
    anywhere: "Ükskõik kus",
    magicHelp:
      "Iga mängija kirjutab enne mängu oma kaardile ühe numbri. Võidab see, kelle number loositakse esimesena.",
    remove: "Eemalda",
    save: "Salvesta",
    needName: "Lisa nimi",
    needSquare: "Märgi vähemalt üks ruut",
    fewer: "Vähem võite",
    moreWins: "Rohkem võite",
    row: "rida",
    names: {
      corners: "Neli nurka",
      magic: "Maagiline number",
      x: "Mõlemad diagonaalid",
      full: "Täismäng",
      row: "Rida",
      col: "Tulp",
      frame: "Raam",
      ring: "Väike raam",
      plus: "Plussmärk",
      diag: "Üks diagonaal",
      square: "Väike ruut",
      square3: "Suur ruut",
      tworows: "Kaks rida",
      edges: "Ülemine ja alumine rida",
      t: "T-täht",
      l: "L-täht",
      h: "H-täht",
      zigzag: "Siksak",
      pyramid: "Püramiid",
      arrow: "Nool",
      heart: "Süda",
    },
  },
  en: {
    title: "Bingo patterns",
    undo: "Undo",
    edit: "Edit",
    popOut: "Pop out",
    won: "Gone",
    wonBig: "Gone!",
    skip: "Continue",
    next: "Next game",
    open: (n) =>
      n === 0
        ? "Everything is gone!"
        : n === 1
          ? "1 pattern open"
          : `${n} patterns open`,
    left: (n) => (n === 1 ? "1 win left" : `${n} wins left`),
    count: (n) => (n === 1 ? "1 pattern" : `${n} patterns`),
    mark: "Mark a win",
    reopen: "Bring back into the game",
    setup: "Game patterns",
    howMany: "Wins",
    addPattern: "Add a pattern",
    drawOwn: "Draw your own",
    done: "Done",
    start: "Start game",
    back: "Back to game",
    newGame: "New game",
    reset: "Reset to the usual patterns",
    sure: "Are you sure?",
    sureShort: "Sure?",
    newP: "New pattern",
    editP: "Edit pattern",
    cancel: "Cancel",
    name: "Pattern name",
    move: "Move",
    moveLeft: "Left",
    moveRight: "Right",
    moveUp: "Up",
    moveDown: "Down",
    turn: "Turn",
    copy: "Duplicate",
    exact: "Exactly here",
    anywhere: "Anywhere",
    magicHelp:
      "Before the game, each player writes one number on their own card. The player whose number is drawn first wins.",
    remove: "Remove",
    save: "Save",
    needName: "Add a name",
    needSquare: "Mark at least one square",
    fewer: "Fewer wins",
    moreWins: "More wins",
    row: "row",
    names: {
      corners: "Four corners",
      magic: "Magic number",
      x: "Both diagonals",
      full: "Full card",
      row: "Row",
      col: "Column",
      frame: "Frame",
      ring: "Small frame",
      plus: "Plus sign",
      diag: "One diagonal",
      square: "Small square",
      square3: "Big square",
      tworows: "Two rows",
      edges: "Top and bottom row",
      t: "Letter T",
      l: "Letter L",
      h: "Letter H",
      zigzag: "Zigzag",
      pyramid: "Pyramid",
      arrow: "Arrow",
      heart: "Heart",
    },
  },
};

/* ===== 2. Shapes =====
   Drawn as five rows of five squares; # is a square the pattern needs. */

const draw = (text) =>
  [...text.replace(/\s/g, "")].flatMap((mark, i) => (mark === "#" ? [i] : []));
const SHAPES = {
  corners: draw("#...# ..... ..... ..... #...#"),
  magic: [],
  x: draw("#...# .#.#. ..#.. .#.#. #...#"),
  full: draw("##### ##### ##### ##### #####"),
  row: draw("..... ..... ##### ..... ....."),
  col: draw("..#.. ..#.. ..#.. ..#.. ..#.."),
  frame: draw("##### #...# #...# #...# #####"),
  ring: draw("..... .###. .#.#. .###. ....."),
  plus: draw("..#.. ..#.. ##### ..#.. ..#.."),
  diag: draw("#.... .#... ..#.. ...#. ....#"),
  square: draw("..... .##.. .##.. ..... ....."),
  square3: draw("..... .###. .###. .###. ....."),
  tworows: draw("..... ##### ..... ##### ....."),
  edges: draw("##### ..... ..... ..... #####"),
  t: draw("##### ..#.. ..#.. ..#.. ..#.."),
  l: draw("#.... #.... #.... #.... #####"),
  h: draw("#...# #...# ##### #...# #...#"),
  zigzag: draw("..... .#.#. #.#.# ..... ....."),
  pyramid: draw("..... ..... ..#.. .###. #####"),
  arrow: draw("..#.. .###. #.#.# ..#.. ..#.."),
  heart: draw(".#.#. ##### ##### .###. ..#.."),
};
const LIBRARY = Object.keys(SHAPES); // order of the "add a pattern" list
const DEFAULTS = ["corners", "magic", "x", "full"]; // every new game starts with these
const START_WINS = { corners: 2 }; // everything else starts with 1
const START_ANYWHERE = ["row", "col", "diag"]; // everything else starts as "exactly here"
const COLOURS = [
  "#FFD24A",
  "#FF9FB8",
  "#FFA95C",
  "#C9B6F8",
  "#8CCBF2",
  "#9ADBB0",
  "#F3EE8A",
  "#7FDAD6",
  "#FF8A7A",
  "#C5E86C",
  "#B9C7D6",
  "#E3C08F",
];
const MAX_WINS = 6;
const SQUARES = Array.from({ length: 25 }, (_, i) => i);

const moved = (mask, dx, dy) => {
  const spots = mask.map((i) => [(i % 5) + dx, Math.floor(i / 5) + dy]);
  const fits =
    mask.length && spots.every(([x, y]) => x >= 0 && x < 5 && y >= 0 && y < 5);
  return fits ? spots.map(([x, y]) => y * 5 + x) : null;
};
const turned = (mask) => mask.map((i) => (i % 5) * 5 + 4 - Math.floor(i / 5));
const sameMask = (a, b) =>
  a.length === b.length && a.every((i) => b.includes(i));
const MOVES = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };

/** What can be adjusted for a pattern: its place on the card, and its direction. */
function options(p) {
  if (p.kind === "magic")
    return { movable: false, canPlace: false, canTurn: false };
  const movable = Object.values(MOVES).some(([x, y]) => moved(p.mask, x, y));
  const canPlace = movable || p.key === "diag";
  const canTurn =
    p.mask.length > 0 &&
    !sameMask(turned(p.mask), p.mask) &&
    !["row", "col"].includes(p.key) &&
    !(canPlace && p.any);
  return { movable, canPlace, canTurn };
}

/* ===== 3. State and saving ===== */

const STORE = "bingo-mustrid";
let state = load();

function makePattern(key, id, colour) {
  return {
    id,
    key,
    name: "",
    kind: key === "magic" ? "magic" : "shape",
    mask: [...(SHAPES[key] || [])],
    any: START_ANYWHERE.includes(key),
    wins: START_WINS[key] || 1,
    won: 0,
    colour,
  };
}
function newGame(lang) {
  return {
    lang,
    screen: "setup",
    started: false,
    from: "setup",
    draft: null,
    past: [],
    patterns: DEFAULTS.map((key, i) => makePattern(key, i + 1, COLOURS[i])),
    nextId: DEFAULTS.length + 1,
  };
}

/** Reads the saved game. Anything damaged or unknown is dropped rather than trusted. */
function load() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORE));
  } catch {
    /* no saved game */
  }
  if (!saved || typeof saved !== "object") return newGame("et");
  const fresh = newGame(saved.lang === "en" ? "en" : "et");
  if (!Array.isArray(saved.patterns)) return fresh;
  const whole = (value, low, high, other) =>
    Number.isInteger(value) && value >= low && value <= high ? value : other;
  const clean = (p) => {
    if (!p || typeof p !== "object") return null;
    const kind = p.kind === "magic" ? "magic" : "shape",
      wins = whole(p.wins, 1, MAX_WINS, 1);
    const key = LIBRARY.includes(p.key) ? p.key : null,
      name = typeof p.name === "string" ? p.name.slice(0, 60) : "";
    const mask = Array.isArray(p.mask)
      ? SQUARES.filter((i) => p.mask.includes(i))
      : [];
    return {
      id: whole(p.id, 1, 1e9, null),
      key,
      name,
      kind,
      mask,
      any: p.any === true,
      wins,
      won: whole(p.won, 0, wins, 0),
      colour: COLOURS.includes(p.colour) ? p.colour : COLOURS[0],
    };
  };
  const patterns = saved.patterns
    .map(clean)
    .filter(
      (p) =>
        p && p.id && (p.name || p.key) && (p.kind === "magic" || p.mask.length),
    );
  const draft = clean(saved.draft),
    started = saved.started === true && patterns.length > 0;
  let screen = ["setup", "library", "play", "edit"].includes(saved.screen)
    ? saved.screen
    : "setup";
  if ((screen === "play" && !started) || (screen === "edit" && !draft))
    screen = "setup";
  const past = Array.isArray(saved.past)
    ? saved.past
        .filter(
          (step) =>
            Array.isArray(step) &&
            step.every(
              (x) => x && Number.isInteger(x.id) && Number.isInteger(x.won),
            ),
        )
        .slice(-100)
    : [];
  return {
    ...fresh,
    screen,
    started,
    from: saved.from === "library" ? "library" : "setup",
    draft,
    past,
    patterns,
    nextId: Math.max(0, ...patterns.map((p) => p.id)) + 1,
  };
}
function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(state));
  } catch {
    /* private window: the game still works, it just isn't kept */
  }
}

const words = () => WORDS[state.lang];
const nameOf = (p) => p.name || (p.key ? words().names[p.key] : "");
const isOpen = (p) => p.won < p.wins;
const byId = (id) => state.patterns.find((p) => p.id === id);
const freeColour = () =>
  COLOURS.find((c) => !state.patterns.some((p) => p.colour === c)) ||
  COLOURS[state.nextId % COLOURS.length];

function update(change, effect) {
  Object.assign(state, change);
  save();
  renderAll(effect);
}

/* ===== 4. Game actions ===== */

function setWon(id, step) {
  const pattern = byId(id);
  if (!pattern) return;
  const won = Math.max(0, Math.min(pattern.wins, pattern.won + step));
  if (won === pattern.won) return;
  const closes = step > 0 && won === pattern.wins;
  const from = closes
    ? roots.map((root) =>
        boxOf(root, `.tickets [data-id="${id}"], .rows [data-id="${id}"]`),
      )
    : [];
  stopCelebration();
  const past = [
    ...state.past,
    state.patterns.map((p) => ({ id: p.id, won: p.won })),
  ].slice(-100);
  update(
    {
      past,
      patterns: state.patterns.map((p) => (p.id === id ? { ...p, won } : p)),
    },
    step > 0 && !closes ? { hit: id } : null,
  );
  if (closes) roots.forEach((root, i) => celebrate(root, byId(id), from[i]));
}

function undo() {
  const step = state.past[state.past.length - 1];
  if (!step) return;
  stopCelebration();
  const patterns = state.patterns.map((p) => {
    const old = step.find((x) => x.id === p.id);
    return old ? { ...p, won: Math.min(p.wins, old.won) } : p;
  });
  update({ past: state.past.slice(0, -1), patterns });
}

const changePattern = (id, change) =>
  update({
    patterns: state.patterns.map((p) =>
      p.id === id ? { ...p, ...change(p) } : p,
    ),
  });
const changeDraft = (change) =>
  update({ draft: { ...state.draft, ...change } });
function reorder(from, to) {
  if (to < 0 || to >= state.patterns.length || from === to) return;
  const patterns = [...state.patterns];
  patterns.splice(to, 0, ...patterns.splice(from, 1));
  update({ patterns });
}
const clampWins = (p, step) =>
  Math.max(1, p.won, Math.min(MAX_WINS, p.wins + step));

const draftProblem = (d) =>
  !nameOf(d).trim()
    ? "needName"
    : d.kind === "shape" && !d.mask.length
      ? "needSquare"
      : "";
const finished = (d) => ({
  ...d,
  name: d.key ? "" : d.name.trim(),
  any: options(d).canPlace && d.any,
});

/** The first tap asks, a second tap within four seconds does it. */
function confirmFirst(el, action) {
  if (el.dataset.sure) {
    action();
    return;
  }
  const label = el.textContent,
    L = words();
  el.dataset.sure = "1";
  el.textContent = el.closest(".bar") ? L.sureShort : L.sure;
  setTimeout(() => {
    if (el.isConnected) {
      delete el.dataset.sure;
      el.textContent = label;
    }
  }, 4000);
}

const isUntouched = (p) => {
  if (!DEFAULTS.includes(p.key) || p.name) return false;
  const original = makePattern(p.key, p.id, p.colour);
  return (
    p.any === original.any &&
    p.wins === original.wins &&
    sameMask(p.mask, original.mask)
  );
};
const isDefaultList = () =>
  state.patterns.length === DEFAULTS.length &&
  state.patterns.every((p, i) => p.key === DEFAULTS[i] && isUntouched(p));

/** Back to the usual patterns. In the middle of a game, wins already marked on them are kept. */
function resetPatterns() {
  let nextId = state.nextId;
  const patterns = DEFAULTS.map((key, i) => {
    const old = state.patterns.find((p) => p.key === key),
      p = makePattern(key, old ? old.id : nextId++, COLOURS[i]);
    return { ...p, won: old ? Math.min(old.won, p.wins) : 0 };
  });
  update({ patterns, nextId });
}

const ACTIONS = {
  lang: (el) => update({ lang: el.dataset.lang }),
  undo,
  win: (el) => setWon(+el.dataset.id, isOpen(byId(+el.dataset.id)) ? 1 : -1),
  reopen: (el) => setWon(+el.dataset.id, -1),
  float: () => toggleFloating(),
  toSetup: () => {
    stopCelebration();
    update({ screen: "setup" });
  },
  toLibrary: () => update({ screen: "library" }),
  play: () => update({ screen: "play", started: true }),
  next: () => {
    stopCelebration();
    update(newGame(state.lang));
  },
  askNew: (el) =>
    confirmFirst(el, () => {
      stopCelebration();
      update(newGame(state.lang));
    }),
  reset: (el) => {
    // only asks when something you added or changed would be lost
    if (state.patterns.every(isUntouched)) resetPatterns();
    else confirmFirst(el, resetPatterns);
  },
  less: (el) =>
    changePattern(+el.dataset.id, (p) => ({ wins: clampWins(p, -1) })),
  more: (el) =>
    changePattern(+el.dataset.id, (p) => ({ wins: clampWins(p, 1) })),
  remove: (el) =>
    update({ patterns: state.patterns.filter((p) => p.id !== +el.dataset.id) }),
  edit: (el) => {
    const p = byId(+el.dataset.id);
    update({
      screen: "edit",
      from: "setup",
      draft: { ...p, mask: [...p.mask] },
    });
  },
  shape: (el) => {
    const key = el.dataset.key;
    if (state.patterns.some((p) => p.key === key))
      update({ patterns: state.patterns.filter((p) => p.key !== key) });
    else
      update({
        nextId: state.nextId + 1,
        patterns: [
          ...state.patterns,
          makePattern(key, state.nextId, freeColour()),
        ],
      });
  },
  drawOwn: () =>
    update({
      screen: "edit",
      from: "library",
      draft: {
        ...makePattern(null, 0, freeColour()),
        id: state.nextId,
        isNew: true,
      },
    }),
  place: (el) => changeDraft({ any: el.dataset.any === "1" }),
  move: (el) => {
    const mask = moved(state.draft.mask, ...MOVES[el.dataset.way]);
    if (mask) changeDraft({ mask });
  },
  turn: () => changeDraft({ mask: turned(state.draft.mask) }),
  draftLess: () => changeDraft({ wins: clampWins(state.draft, -1) }),
  draftMore: () => changeDraft({ wins: clampWins(state.draft, 1) }),
  cancel: () => update({ screen: state.from, draft: null }),
  removeDraft: () =>
    update({
      screen: "setup",
      draft: null,
      patterns: state.patterns.filter((p) => p.id !== state.draft.id),
    }),
  copyDraft: () => {
    if (draftProblem(state.draft)) return;
    const done = finished(state.draft),
      copy = {
        ...done,
        mask: [...done.mask],
        id: state.nextId,
        won: 0,
        colour: freeColour(),
      };
    update({
      nextId: state.nextId + 1,
      draft: { ...copy, mask: [...copy.mask] },
      patterns: [
        ...state.patterns.map((p) => (p.id === done.id ? done : p)),
        copy,
      ],
    });
  },
  saveDraft: () => {
    if (draftProblem(state.draft)) return;
    const { isNew, ...done } = finished(state.draft);
    if (byId(done.id))
      update({
        screen: "setup",
        draft: null,
        patterns: state.patterns.map((p) => (p.id === done.id ? done : p)),
      });
    else
      update({
        screen: "setup",
        draft: null,
        nextId: state.nextId + 1,
        patterns: [...state.patterns, done],
      });
  },
};

/* ===== 5. Layout =====
   Works out sizes from the window: tries every number of columns, with the win
   circles beside or under the boards, and keeps the version with the biggest,
   most readable boards. Every board on the screen gets the same size, tickets
   are only as tall as they need to be, and boards in a row start level. */

const clamp = (low, x, high) => Math.max(low, Math.min(high, x));
const pen = document.createElement("canvas").getContext("2d");
let widths = new Map();
function textWidth(text, size) {
  if (!widths.has(text)) {
    pen.font =
      '700 100px "Roboto Condensed", "Arial Narrow", Arial, sans-serif';
    widths.set(text, pen.measureText(text).width / 100);
  }
  return widths.get(text) * size;
}
function countLines(text, size, room) {
  let lines = 1,
    used = 0;
  for (const word of text.split(" ")) {
    const w = textWidth(word, size),
      gap = used ? textWidth(" ", size) : 0;
    if (used && used + gap + w > room) {
      lines++;
      used = 0;
    }
    lines += Math.max(0, Math.ceil(w / room) - 1);
    used += (used ? gap : 0) + w;
  }
  return lines;
}

function layout(list, W, H, below, headline, subline) {
  const N = list.length,
    GAP = 10,
    TEXT = 130; // TEXT: room for "1 win left" beside a board
  const headRoom =
    (W - 44) / (textWidth(headline, 1) + textWidth(subline, 0.58));
  const head = Math.floor(
    clamp(18, Math.min(W * 0.079, H * 0.052, headRoom), 64),
  );
  const w = W - 32,
    h =
      H -
      30 -
      head * 1.1 -
      12 -
      (below === "strip" ? 56 : below === "button" ? 80 : 0);
  const most = Math.max(...list.map((p) => p.wins)),
    dabCols = most > 3 ? 2 : 1;
  const boardIn = (room, circles) => {
    const b = room / (1 + 0.18 * circles);
    return b * 0.18 < 12 ? room - 12 * circles : b;
  }; // leaves room for the circles
  let best = null;
  for (let columns = 1; columns <= Math.min(N, 8); columns++)
    for (const under of [false, true]) {
      const count = Math.ceil(N / columns),
        rest = N % columns,
        space = h - GAP * (count - 1) - 3;
      const th = space / count,
        tw = (w - GAP * (columns - 1)) / columns;
      const pad = Math.round(clamp(8, Math.min(tw, th) * 0.06, 16));
      const name = Math.round(clamp(15, Math.min(tw * 0.12, th * 0.135), 44)),
        note = Math.round(clamp(14, name * 0.78, 26));
      const dabGap = th < 150 ? 4 : 6;
      const rows = Array.from({ length: count }, (_, r) => {
        const items = list.slice(r * columns, (r + 1) * columns),
          part = items.length < columns;
        const inner =
          (part ? (w - GAP * (items.length - 1)) / items.length : tw) - 2 * pad;
        const lines = (p) => countLines(nameOf(p), name, inner) * name * 1.05;
        return {
          items,
          part,
          inner,
          bare: Math.ceil(Math.max(...items.map(lines))),
          full: Math.ceil(
            Math.max(
              ...items.map(
                (p) =>
                  lines(p) +
                  (p.any
                    ? countLines(words().anywhere, note, inner) * note * 1.15
                    : 0),
              ),
            ),
          ),
          place: under ? "under" : "side",
        };
      });
      // The board is as big as the narrowest ticket and the total height allow; circles are 18% of it.
      let board = 0;
      for (let pass = 0; pass < 2; pass++) {
        const tall = rows.filter((r) => r.place === "under").length;
        const fixed = rows.reduce(
          (sum, r) =>
            sum +
            2 * pad +
            8 +
            (r.place === "wide" ? r.bare : r.full) +
            (r.place === "under" ? GAP : 0),
          0,
        );
        const byWidth = Math.min(
          ...rows.map((r) =>
            r.place === "under"
              ? r.inner
              : r.place === "wide"
                ? r.inner - 12 - TEXT
                : boardIn(r.inner - 12 - (dabCols - 1) * dabGap, dabCols),
          ),
        );
        board = Math.floor(
          clamp(
            30,
            Math.min(byWidth, boardIn((space - fixed) / count, tall / count)),
            900,
          ),
        );
        rows.forEach((r) => {
          if ((!under || r.part) && r.inner > board + 12 + TEXT)
            r.place = "wide";
        });
      }
      const narrow = Math.min(...rows.map((r) => r.inner)),
        fits = under ? (narrow - (most - 1) * dabGap) / most : board;
      const dab = Math.floor(
        clamp(10, Math.min(Math.max(12, board * 0.18), fits), 52),
      );
      rows.forEach((r) => {
        r.top = r.place === "wide" ? r.bare : r.full;
        const perLine =
          r.place === "under"
            ? Math.max(1, Math.floor((r.inner + dabGap) / (dab + dabGap)))
            : r.place === "wide"
              ? MAX_WINS
              : dabCols;
        const lines = Math.ceil(
            Math.max(...r.items.map((p) => p.wins)) / perLine,
          ),
          circles = lines * dab + (lines - 1) * dabGap;
        const beside =
          r.place === "wide"
            ? circles +
              (GAP + note * 1.15) * (r.items.some((p) => p.any) ? 2 : 1)
            : circles;
        r.height = Math.ceil(
          2 * pad +
            8 +
            r.top +
            (r.place === "under"
              ? board + GAP + circles
              : Math.max(board, beside)),
        );
      });
      const total = rows.reduce((sum, r) => sum + r.height, GAP * (count - 1));
      const score = board * 2.2 + name * 4 - Math.max(0, total - h) * 2; // too tall to fit: only if nothing else does
      if (!best || score > best.score)
        best = {
          score,
          columns,
          rest,
          rows,
          pad,
          name,
          note,
          dab,
          dabGap,
          dabCols,
          head,
          board,
          gap: Math.round(clamp(2, board * 0.026, 9)),
        };
    }
  return best;
}

/* ===== 6. Views ===== */

const esc = (text) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (size, box, width, paths, colour = "currentColor") =>
  `<svg width="${size}" height="${size}" viewBox="0 0 ${box} ${box}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const ICON = {
  undo: icon(
    24,
    20,
    2,
    '<path d="M7 4 3 8l4 4"/><path d="M3 8h9a4.5 4.5 0 0 1 0 9H8"/>',
  ),
  float: icon(
    24,
    20,
    2,
    '<path d="M9 15H2V3h16v5"/><rect x="11" y="11" width="7" height="6" fill="currentColor"/>',
  ),
  tick: icon(14, 20, 3.4, '<path d="M4 10.5 8.5 15 16 6"/>', "#FFFFFF"),
  cross: icon(18, 18, 2.4, '<path d="M3 3l12 12M15 3 3 15"/>'),
  pencil: icon(17, 44, 4.5, '<path d="M6 38l3-10L30 7l7 7-21 21z"/>'),
  grip: '<svg width="14" height="22" viewBox="0 0 14 22" fill="currentColor" aria-hidden="true"><circle cx="3" cy="3" r="2"/><circle cx="11" cy="3" r="2"/><circle cx="3" cy="11" r="2"/><circle cx="11" cy="11" r="2"/><circle cx="3" cy="19" r="2"/><circle cx="11" cy="19" r="2"/></svg>',
  draw: icon(
    44,
    44,
    3,
    '<path d="M10 34l2-8L29 9l6 6-17 17z"/><path d="M25 13l6 6"/>',
  ),
  turn: icon(
    22,
    22,
    2.4,
    '<path d="M18 11a7 7 0 1 1-2.5-5.4"/><path d="M16.5 1.5v4.7h-4.7"/>',
  ),
  arrow: (angle) =>
    icon(
      22,
      22,
      2.6,
      `<g transform="rotate(${angle} 11 11)"><path d="M11 18V4"/><path d="M5 10l6-6 6 6"/></g>`,
    ),
};

const mini = (p, cell, dark) =>
  p.kind === "magic"
    ? `<span class="ball${dark ? " dark" : ""}" style="--c:${cell}px" aria-hidden="true">?</span>`
    : `<span class="mini${dark ? " dark" : ""}" style="--c:${cell}px" aria-hidden="true">${SQUARES.map((i) => (p.mask.includes(i) ? '<i class="on"></i>' : "<i></i>")).join("")}</span>`;
const dabs = (p, hit, small) =>
  `<span class="dabs">${SQUARES.slice(0, p.wins)
    .map(
      (i) =>
        `<span class="dab${small ? " small" : ""}${i < p.won ? " on" : ""}${hit && i === p.won - 1 ? " hit" : ""}">${i < p.won ? ICON.tick : ""}</span>`,
    )
    .join("")}</span>`;
const spot = (i) => `--at:${Math.floor(i / 5) + 1}/${(i % 5) + 1}`;

function barView(inGame) {
  const L = words(),
    lang = (code, label) =>
      `<button class="lang" data-act="lang" data-lang="${code}" aria-pressed="${state.lang === code}" aria-label="${label}">${code.toUpperCase()}</button>`;
  return (
    `<div>${lang("et", "Eesti keel")}${lang("en", "English")}</div>` +
    (inGame
      ? `<div>
    <button data-act="undo" aria-label="${L.undo}" title="${L.undo}" ${state.past.length ? "" : "disabled"}>${ICON.undo}</button>
    <button class="word" data-act="askNew">${L.newGame}</button>
    <button class="word" data-act="toSetup">${L.edit}</button>
    ${canFloat ? `<button data-act="float" aria-label="${L.popOut}" title="${L.popOut}" aria-pressed="${!!floating}">${ICON.float}</button>` : ""}
  </div>`
      : "")
  );
}

function playView(W, H, effect) {
  const L = words(),
    open = state.patterns.filter(isOpen),
    won = state.patterns.filter((p) => !isOpen(p)),
    over = !open.length;
  const list = over ? state.patterns : open,
    headline = L.open(open.length);
  const subline = over
    ? ""
    : L.left(open.reduce((sum, p) => sum + p.wins - p.won, 0));
  const fit = layout(
    list,
    W,
    H,
    over ? "button" : won.length ? "strip" : "",
    headline,
    subline,
  );
  const tickets = list
    .map((p, i) => {
      const row = fit.rows[Math.floor(i / fit.columns)],
        wide = row.place === "wide",
        hit = effect && effect.hit === p.id,
        name = esc(nameOf(p));
      const span = fit.rest
        ? i >= list.length - fit.rest
          ? fit.columns
          : fit.rest
        : 1;
      const note = p.any ? `<span class="note">${L.anywhere}</span>` : "",
        left = isOpen(p) ? L.left(p.wins - p.won) : L.wonBig;
      const pop = effect && effect.finale ? " pop" : "";
      return `<button class="ticket${row.place === "side" ? "" : ` ${row.place}`}${hit ? " hit" : ""}${pop}" data-act="win" data-id="${p.id}" data-focus="win${p.id}"
      aria-label="${name}, ${left}. ${isOpen(p) ? L.mark : L.reopen}" style="--colour:${p.colour};--when:${100 + i * 90}ms;--dabcols:${p.wins > 3 ? fit.dabCols : 1};--top:${row.top}px;grid-column:span ${span}">
      <span class="top"><span class="name">${name}</span>${wide ? "" : note}</span>
      <span class="body"><span class="grid">${SQUARES.map((k) => `<i style="${spot(k)}"${p.kind === "shape" && p.mask.includes(k) ? ' class="on"' : ""}></i>`).join("")}${p.kind === "magic" ? "<b>?</b>" : ""}</span>
      <span class="side">${dabs(p, hit, fit.dab < 20)}${wide ? `<span class="note">${left}</span>${note}` : ""}</span></span>
    </button>`;
    })
    .join("");
  const cell = clamp(
    3,
    Math.floor(((W - 116) / Math.max(1, won.length) - 14) / 5),
    6,
  );
  const below = over
    ? `<button class="big" data-act="next">${L.next}</button>`
    : won.length
      ? `<div class="won"><h2>${L.won}</h2>${won.map((p) => `<button data-act="reopen" data-id="${p.id}" aria-label="${esc(nameOf(p))}. ${L.reopen}" title="${esc(nameOf(p))}">${mini(p, cell, true)}</button>`).join("")}</div>`
      : "";
  return `<div class="play on-colour" style="--head:${fit.head}px;--cols:${fit.columns * (fit.rest || 1)};--pad:${fit.pad}px;--name:${fit.name}px;--note:${fit.note}px;--dab:${fit.dab}px;--dabgap:${fit.dabGap}px;--gap:${fit.gap}px;--size:${fit.board}px;--rows:${fit.rows.map((r) => `${r.height}px`).join(" ")}">
    <div class="head" aria-live="polite"><h1>${headline}</h1><span>${subline}</span></div>
    <div class="tickets">${tickets}</div>${below}</div>`;
}

function floatView(W, H, effect) {
  const L = words(),
    open = state.patterns.filter(isOpen),
    list = open.length ? open : state.patterns;
  const columns = list.length > 6 || (W > 480 && list.length > 3) ? 2 : 1,
    rows = Math.ceil(list.length / columns);
  const height = Math.min(110, (H - 62 - 6 * (rows - 1)) / rows),
    under = columns === 2;
  const cell = clamp(
      4,
      Math.floor((height - 14) / 5),
      Math.floor((W / columns) * 0.045),
    ),
    name = Math.round(
      clamp(
        13,
        Math.min(
          height * (under ? 0.29 : 0.36),
          (W / columns) * (under ? 0.095 : 0.065),
        ),
        34,
      ),
    );
  const dab = Math.round(clamp(12, under ? height * 0.24 : height * 0.44, 40));
  return `<div class="float on-colour" style="--cols:${columns};--rowmax:110px;--name:${name}px;--dab:${dab}px">
    <div class="mini-head"><h1>${L.open(open.length)}</h1><button data-act="undo" aria-label="${L.undo}" title="${L.undo}" ${state.past.length ? "" : "disabled"}>${ICON.undo}</button></div>
    <div class="rows">${list
      .map((p) => {
        const hit = effect && effect.hit === p.id,
          circles = dabs(p, hit, dab < 20),
          name = esc(nameOf(p));
        return `<button class="row${hit ? " hit" : ""}" data-act="win" data-id="${p.id}" data-focus="win${p.id}" style="--colour:${p.colour}" aria-label="${name}, ${isOpen(p) ? `${L.left(p.wins - p.won)}. ${L.mark}` : L.reopen}">
        ${mini(p, cell)}<span class="text">${name}${p.any ? `<span class="note">${L.anywhere}</span>` : ""}${under ? circles : ""}</span>${under ? "" : circles}</button>`;
      })
      .join("")}</div></div>`;
}

function setupView() {
  const L = words();
  return `<div class="page"><div class="scroll on-colour">
    <div class="title"><h1>${L.setup}</h1>${state.patterns.length ? `<span class="wins">${L.howMany}</span>` : ""}</div>
    ${state.patterns
      .map((p, i) => {
        const name = esc(nameOf(p)),
          step = (act, sign, label) =>
            `<button class="step" data-act="${act}" data-id="${p.id}" data-focus="${act}${p.id}" aria-label="${label}: ${name}">${sign}</button>`;
        return `<div class="item" style="--colour:${p.colour}">
      <button class="grip" data-focus="grip${p.id}" aria-label="${L.move}: ${name}, ${i + 1}/${state.patterns.length}" title="${L.move}">${ICON.grip}</button>
      <button class="open" data-act="edit" data-id="${p.id}" aria-label="${L.edit}: ${name}">${mini(p, 7)}<span class="label">${name} ${ICON.pencil}${p.any ? `<span class="note">${L.anywhere}</span>` : ""}</span></button>
      ${step("less", "−", L.fewer)}<span class="count">${p.wins}</span>${step("more", "+", L.moreWins)}
      <button class="cross" data-act="remove" data-id="${p.id}" aria-label="${L.remove}: ${name}">${ICON.cross}</button></div>`;
      })
      .join("")}
    <button class="dashed" data-act="toLibrary">${L.addPattern}</button>
    ${isDefaultList() ? "" : `<button class="link reset" data-act="reset">${L.reset}</button>`}
  </div><div class="foot">${state.started ? `<button class="second" data-act="askNew">${L.newGame}</button>` : ""}<button class="big" data-act="play" ${state.patterns.length ? "" : "disabled"}>${state.started ? L.back : L.start}</button></div></div>`;
}

function libraryView() {
  const L = words();
  return `<div class="page roomy"><div class="title" style="padding:16px 16px 10px;margin:0"><h1>${L.addPattern}</h1><span aria-live="polite">${L.count(state.patterns.length)}</span></div>
    <div class="scroll library">${LIBRARY.map((key) => {
      const used = state.patterns.find((p) => p.key === key),
        shape = {
          kind: key === "magic" ? "magic" : "shape",
          mask: SHAPES[key],
        };
      return `<button class="shape" data-act="shape" data-key="${key}" data-focus="shape${key}" aria-pressed="${!!used}"${used ? ` style="--colour:${used.colour}"` : ""}>${mini(shape, 8, !used)}<span class="label">${L.names[key]}</span>${used ? `<span class="tick">${ICON.tick}</span>` : ""}</button>`;
    }).join(
      "",
    )}<button class="shape own" data-act="drawOwn">${ICON.draw}<span class="label">${L.drawOwn}</span></button></div>
    <div class="foot"><button class="big" data-act="toSetup">${L.done}</button></div></div>`;
}

function editorView() {
  const L = words(),
    d = state.draft,
    can = options(d),
    known = !!byId(d.id),
    problem = draftProblem(d);
  const arrow = (way, angle, label) =>
    `<button class="arrow" data-act="move" data-way="${way}" data-focus="move${way}" aria-label="${label}" ${moved(d.mask, ...MOVES[way]) ? "" : "disabled"}>${ICON.arrow(angle)}</button>`;
  const shape = `<div class="card on-colour" style="--colour:${d.colour}"><div class="letters" aria-hidden="true">${[..."BINGO"].map((c) => `<span>${c}</span>`).join("")}</div>
      <div class="cells">${SQUARES.map((i) => `<button class="cell" data-cell="${i}" data-focus="cell${i}" aria-label="${"BINGO"[i % 5]}, ${L.row} ${Math.floor(i / 5) + 1}" aria-pressed="${d.mask.includes(i)}"></button>`).join("")}</div></div>
    ${can.canPlace ? `<div class="tabs"><button data-act="place" data-any="0" data-focus="exact" aria-pressed="${!d.any}">${L.exact}</button><button data-act="place" data-any="1" data-focus="any" aria-pressed="${d.any}">${L.anywhere}</button></div>` : ""}
    ${can.movable && !d.any ? `<div class="line"><span>${L.move}</span><span>${arrow("left", -90, L.moveLeft)}${arrow("right", 90, L.moveRight)}${arrow("up", 0, L.moveUp)}${arrow("down", 180, L.moveDown)}</span></div>` : ""}
    ${can.canTurn ? `<button class="turn" data-act="turn" data-focus="turn">${ICON.turn}${L.turn}</button>` : ""}`;
  return `<div class="page"><div class="scroll editor">
    <div class="title"><h1>${known ? L.editP : L.newP}</h1><button class="link" data-act="cancel">${L.cancel}</button></div>
    <input type="text" maxlength="60" autocomplete="off" data-focus="name" aria-label="${L.name}" placeholder="${L.name}" value="${esc(nameOf(d))}">
    ${d.kind === "magic" ? `<div class="card magic" style="--colour:${d.colour}"><span class="ball" aria-hidden="true">?</span><p>${L.magicHelp}</p></div>` : shape}
    <div class="line"><span>${L.howMany}</span><span><button class="step" data-act="draftLess" data-focus="dl" aria-label="${L.fewer}">−</button><span class="count">${d.wins}</span><button class="step" data-act="draftMore" data-focus="dm" aria-label="${L.moreWins}">+</button></span></div>
  </div><div class="foot">${known ? `<button class="second" data-act="removeDraft">${L.remove}</button><button class="second" data-act="copyDraft">${L.copy}</button>` : ""}<button class="big" data-act="saveDraft" ${problem ? "disabled" : ""}>${L[problem || "save"]}</button></div></div>`;
}

/** Draws one window. `root` is the main page or the floating window. */
function render(root, effect) {
  if (drag && drag.root === root) stopDrag(false); // the rows are about to be replaced
  const isFloating = root === floating,
    screen = isFloating ? "float" : state.screen,
    bar = root.querySelector(".bar"),
    view = root.querySelector(".view");
  const doc = root.ownerDocument,
    focused =
      doc.activeElement && doc.activeElement.dataset
        ? doc.activeElement.dataset.focus
        : null;
  const list = view.querySelector(".scroll"),
    scrolled = list && root.dataset.screen === screen ? list.scrollTop : 0;
  doc.documentElement.lang = state.lang;
  doc.title = words().title;
  bar.hidden = isFloating;
  bar.style.display = isFloating ? "none" : "";
  if (!isFloating) bar.innerHTML = barView(screen === "play");
  const { clientWidth: W, clientHeight: H } = root.querySelector(".stage");
  view.innerHTML =
    screen === "float"
      ? floatView(W, H, effect)
      : screen === "play"
        ? playView(W, H, effect)
        : screen === "library"
          ? libraryView()
          : screen === "edit"
            ? editorView()
            : setupView();
  root.dataset.screen = screen;
  if (scrolled) view.querySelector(".scroll").scrollTop = scrolled;
  if (focused) {
    const el = view.querySelector(`[data-focus="${focused}"]`);
    if (el && !el.disabled) el.focus({ preventScroll: true });
  }
}
const renderAll = (effect) => roots.forEach((root) => render(root, effect));

/* ===== 7. Celebration ===== */

const PARTY_TIME = 3600;
const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function boxOf(root, selector) {
  const el = root.querySelector(selector);
  if (!el) return null;
  const area = root.querySelector(".stage").getBoundingClientRect(),
    box = el.getBoundingClientRect();
  return `inset(${[box.top - area.top, area.right - box.right, area.bottom - box.bottom, box.left - area.left].map((x) => Math.max(0, x).toFixed(1) + "px").join(" ")} round 6px)`;
}

function confetti(amount, colours, start) {
  const any = (low, high) => low + Math.random() * (high - low);
  return `<div class="confetti" aria-hidden="true">${Array.from(
    { length: amount },
    (_, i) => {
      const size = any(1.8, 4.2),
        shape = i % 3;
      return `<s style="left:${any(0, 98).toFixed(1)}%;top:${any(0, 96).toFixed(1)}%;width:${size.toFixed(1)}cqmin;height:${(shape === 1 ? size / 2 : size).toFixed(1)}cqmin;border-radius:${shape ? "2px" : "50%"};background:${colours[i % colours.length]};--dur:${any(1500, 2700).toFixed(0)}ms;--when:${(start + any(0, 600)).toFixed(0)}ms"></s>`;
    },
  ).join("")}</div>`;
}

function celebrate(root, p, from) {
  if (root !== floating && state.screen !== "play") return;
  const L = words(),
    layer = root.querySelector(".layer"),
    last = !state.patterns.some(isOpen),
    magic = p.kind === "magic";
  const step = Math.min(110, 850 / (p.mask.length || 1)),
    wordAt = magic ? 1000 : 480 + step * p.mask.length,
    order = [...p.mask].sort((a, b) => a - b);
  layer.innerHTML = `<button class="party" data-act="skip" aria-label="${esc(nameOf(p))}. ${L.wonBig} ${L.skip}" style="--colour:${p.colour};--word:${wordAt.toFixed(0)}ms">
    ${confetti(100, ["#FFFFFF", "#222222", "#FFFFFF", "#3274A8"], wordAt + 60)}
    <span class="inner"><span class="name">${esc(nameOf(p))}</span>
    <span class="grid">${SQUARES.map((i) => `<i style="${spot(i)}">${!magic && p.mask.includes(i) ? `<u style="--when:${(420 + order.indexOf(i) * step).toFixed(0)}ms"></u>` : ""}</i>`).join("")}${magic ? "<b>!</b>" : ""}</span>
    <span class="word">${L.wonBig}</span></span></button>`;
  const party = layer.firstElementChild,
    full = "inset(0px 0px 0px 0px round 0px)",
    middle = "inset(40% 25% 40% 25% round 6px)";
  const home = boxOf(root, `.won [data-id="${p.id}"] > *`);
  let motion;
  if (calm()) motion = party.animate([{ opacity: 1 }, { opacity: 1 }], 2200);
  else if (last)
    motion = party.animate(
      [
        { clipPath: from || middle, easing: "cubic-bezier(.2,.8,.2,1)" },
        { clipPath: full, offset: 0.1 },
        { clipPath: full },
      ],
      { duration: PARTY_TIME - 300, fill: "both" },
    );
  else
    motion = party.animate(
      [
        {
          clipPath: from || middle,
          opacity: 1,
          easing: "cubic-bezier(.2,.8,.2,1)",
        },
        { clipPath: full, opacity: 1, offset: 0.1 },
        {
          clipPath: full,
          opacity: 1,
          offset: 0.9,
          easing: "cubic-bezier(.6,0,.8,.4)",
        },
        { clipPath: home || middle, opacity: home ? 1 : 0 },
      ],
      { duration: PARTY_TIME, fill: "both" },
    );
  motion.onfinish = () => endCelebration(root, last);
  party.onclick = (event) => {
    event.stopPropagation();
    motion.onfinish = null;
    endCelebration(root, last);
  };
}
function endCelebration(root, last) {
  const layer = root.querySelector(".layer");
  layer.innerHTML = "";
  if (!last || calm()) return;
  render(root, { finale: true });
  layer.innerHTML = confetti(130, COLOURS, 0);
  const falling = layer.firstElementChild;
  falling.animate([{ opacity: 1 }, { opacity: 1 }], 3600).onfinish = () =>
    falling.remove();
}
function stopCelebration() {
  roots.forEach((root) => {
    root.querySelector(".layer").innerHTML = "";
  });
}
const skipCelebration = () =>
  roots.forEach((root) => {
    const party = root.querySelector(".party");
    if (party) party.click();
  });

/* ===== 8. Clicks, keys, windows ===== */

const canFloat = "documentPictureInPicture" in window;
let floating = null; // the root inside the floating window, when it is open
const roots = [];

function addRoot(host) {
  const doc = host.ownerDocument,
    root = doc.createElement("div");
  root.className = "root";
  root.innerHTML =
    '<header class="bar"></header><main class="stage"><div class="view"></div><div class="layer"></div></main>';
  host.append(root);
  root.addEventListener("click", (event) => {
    const el = event.target.closest("[data-act]");
    if (el && !el.disabled && ACTIONS[el.dataset.act]) {
      ACTIONS[el.dataset.act](el);
      return;
    }
    const cell = event.target.closest(".cell");
    if (cell && event.detail === 0) {
      paint(cell, !state.draft.mask.includes(+cell.dataset.cell));
      endPaint();
    } // keyboard
  });
  root.addEventListener("input", (event) => {
    // typing a name: only the save button needs to change
    if (!state.draft || event.target.dataset.focus !== "name") return;
    Object.assign(state.draft, { name: event.target.value, key: null });
    save();
    const problem = draftProblem(state.draft),
      button = root.querySelector('[data-act="saveDraft"]');
    button.disabled = !!problem;
    button.textContent = words()[problem || "save"];
  });
  root.addEventListener("pointerdown", (event) => {
    // press and drag to draw or erase, or to reorder
    const grip = event.target.closest(".grip");
    if (grip && !event.button) {
      startDrag(root, grip, event);
      return;
    }
    const cell = event.target.closest(".cell");
    if (!cell || event.button) return;
    if (cell.hasPointerCapture(event.pointerId))
      cell.releasePointerCapture(event.pointerId);
    painting = { on: !state.draft.mask.includes(+cell.dataset.cell) };
    paint(cell, painting.on);
  });
  root.addEventListener("pointermove", (event) => {
    if (!painting) return;
    const under = doc.elementFromPoint(event.clientX, event.clientY),
      cell = under && under.closest(".cell");
    if (cell) paint(cell, painting.on);
  });
  doc.addEventListener("pointerup", endPaint);
  doc.addEventListener("pointercancel", endPaint);
  doc.addEventListener("keydown", onKey);
  new doc.defaultView.ResizeObserver(() => render(root)).observe(root);
  roots.push(root);
  return root;
}

let painting = null;
function paint(cell, on) {
  const i = +cell.dataset.cell,
    mask = state.draft.mask;
  if (mask.includes(i) === on) return;
  state.draft.mask = on ? [...mask, i] : mask.filter((x) => x !== i);
  cell.setAttribute("aria-pressed", on);
  if (!painting) painting = { on };
}
function endPaint() {
  if (!painting) return;
  painting = null;
  if (state.draft) update({});
}

/* Dragging a row in the setup list. The other rows slide aside, and the order is saved on release. */
let drag = null;
function startDrag(root, grip, event) {
  if (drag) return;
  const item = grip.closest(".item"),
    items = [...root.querySelectorAll(".item")],
    list = root.querySelector(".scroll");
  const boxes = items.map((el) => ({
    top: el.offsetTop,
    height: el.offsetHeight,
  }));
  drag = {
    root,
    grip,
    item,
    items,
    list,
    boxes,
    from: items.indexOf(item),
    to: items.indexOf(item),
    y: event.clientY,
    startY: event.clientY,
    startScroll: list.scrollTop,
  };
  event.preventDefault(); // also keeps the focus outline away while dragging
  root.ownerDocument.activeElement.blur();
  grip.setPointerCapture(event.pointerId);
  grip.onpointermove = (move) => {
    drag.y = move.clientY;
    moveDrag();
  };
  grip.onpointerup = () => stopDrag(true);
  grip.onpointercancel = grip.onlostpointercapture = () => stopDrag(false);
  item.classList.add("dragging");
  root.classList.add("sorting");
  scrollWhileDragging();
}
function moveDrag() {
  const { boxes, from, item, items, list, y, startY, startScroll } = drag,
    me = boxes[from],
    last = boxes[boxes.length - 1];
  const shift = clamp(
    boxes[0].top - me.top,
    y - startY + list.scrollTop - startScroll,
    last.top + last.height - me.top - me.height,
  );
  const top = me.top + shift,
    bottom = top + me.height,
    gap = 8;
  item.style.transform = `translateY(${shift}px)`;
  drag.to = from;
  items.forEach((el, i) => {
    if (i === from) return;
    const middle = boxes[i].top + boxes[i].height / 2;
    const aside =
      i > from && bottom > middle ? -1 : i < from && top < middle ? 1 : 0;
    if (aside < 0) drag.to = Math.max(drag.to, i);
    if (aside > 0) drag.to = Math.min(drag.to, i);
    el.style.transform = aside
      ? `translateY(${aside * (me.height + gap)}px)`
      : "";
  });
}
function scrollWhileDragging() {
  // near the top or bottom edge, a long list scrolls by itself
  if (!drag) return;
  const { list, y } = drag,
    box = list.getBoundingClientRect(),
    edge = 50,
    before = list.scrollTop;
  const speed =
    y < box.top + edge
      ? y - box.top - edge
      : y > box.bottom - edge
        ? y - box.bottom + edge
        : 0;
  if (speed) {
    list.scrollTop += clamp(-12, speed / 4, 12);
    if (list.scrollTop !== before) moveDrag();
  }
  requestAnimationFrame(scrollWhileDragging);
}
function stopDrag(keep) {
  if (!drag) return;
  const { root, grip, item, items, from, to } = drag;
  drag = null;
  grip.onpointermove =
    grip.onpointerup =
    grip.onpointercancel =
    grip.onlostpointercapture =
      null;
  item.classList.remove("dragging");
  root.classList.remove("sorting");
  items.forEach((el) => {
    el.style.transform = "";
  });
  if (keep && from === to) {
    // a plain click selects the handle for the arrow keys, without the outline
    grip.dataset.quiet = "1";
    grip.focus({ preventScroll: true });
    grip.onblur = () => {
      delete grip.dataset.quiet;
    };
  } else if (keep) reorder(from, to);
}

function onKey(event) {
  if (event.key === "Escape" && drag) {
    stopDrag(false);
    return;
  }
  if (
    event.key === "Escape" &&
    event.target.ownerDocument === document &&
    !event.isComposing
  ) {
    if (state.screen === "edit") {
      painting = null;
      ACTIONS.cancel();
      return;
    } // same as the Cancel button
    if (state.screen === "library") {
      ACTIONS.toSetup();
      return;
    } // same as the Done button
    if (state.screen === "setup" && state.started && state.patterns.length) {
      ACTIONS.play();
      return;
    } // same as the Back to game button
  }
  const grip = event.target.closest(".grip");
  if (grip && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
    event.preventDefault();
    const from = [...grip.closest(".scroll").querySelectorAll(".grip")].indexOf(
      grip,
    );
    reorder(from, from + (event.key === "ArrowUp" ? -1 : 1));
    return;
  }
  if (event.target.closest("input") || event.altKey) return;
  const inGame =
    state.screen === "play" || event.target.ownerDocument !== document;
  if (event.key === "Escape") skipCelebration();
  else if (inGame && event.key.toLowerCase() === "z") {
    event.preventDefault();
    undo();
  } else if (
    inGame &&
    /^[1-9]$/.test(event.key) &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.repeat
  ) {
    const p = state.patterns.filter(isOpen)[+event.key - 1];
    if (p) setWon(p.id, 1);
  }
}

/** The small window that stays on top. It shares this page's state, so both always match. */
async function toggleFloating() {
  if (floating) {
    floating.ownerDocument.defaultView.close();
    return;
  }
  let win;
  try {
    win = await documentPictureInPicture.requestWindow({
      width: 340,
      height: 420,
    });
  } catch {
    return;
  }
  const style = win.document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("style.css", location.href).href;
  win.document.head.append(style);
  const host = win.document.createElement("div");
  host.id = "app";
  win.document.body.append(host);
  await new Promise((done) => {
    style.onload = style.onerror = done;
  });
  floating = addRoot(host);
  win.addEventListener("pagehide", () => {
    roots.splice(roots.indexOf(floating), 1);
    floating = null;
    renderAll();
  });
  renderAll();
}

addRoot(document.getElementById("app"));
renderAll();
document.fonts.load('700 20px "Roboto Condensed"', "Õõ").then(() => {
  widths = new Map();
  renderAll();
});
window.addEventListener("storage", (event) => {
  if (event.key === STORE) {
    state = load();
    renderAll();
  }
}); // same game open in two tabs
if ("serviceWorker" in navigator && location.protocol === "https:")
  navigator.serviceWorker.register("sw.js"); // offline use
