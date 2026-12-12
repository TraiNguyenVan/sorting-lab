# Sorting Lab

Learn sorting algorithms by doing them yourself, not just watching animations.

Sorting Lab is an interactive, dependency-free web app that evaluates your drag-and-drop moves against the chosen sorting algorithm.

## Features

- **Insertion sort:** move the current key to its correct position; intermediate values shift right automatically.
- **Bubble sort:** compare the highlighted adjacent pair; swap only if necessary.
- **Free sorting:** arrange the entire array in ascending order.
- Custom arrays of 2–12 integers, including negatives and duplicates.
- Immediate feedback, hints, undo, shuffle, reset, and progress tracking.
- Mouse, touch, and keyboard support; responsive light/dark theme.

## Getting started

Clone the repository and open `index.html` in a browser. No installation or build step is required.

```sh
git clone https://github.com/TraiNguyenVan/sorting-lab.git
cd sorting-lab
```

Alternatively, serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## How to practice

1. Select an algorithm and optionally load your own array.
2. Drag a bar to the destination, or select two bars using clicks, taps, or Enter/Space.
3. Press **Check my move**. When no change is needed, submit without moving.
4. If your answer is wrong, use **Undo move** and retry. Use **Hint** if stuck.

In insertion mode, a step represents one completed insertion rather than each individual shift. In bubble mode, each step represents one adjacent comparison. Bubble sort uses the fixed-pass variant without early termination.

## Development

- `index.html` — interface
- `style.css` — responsive styling
- `engine.js` — pure algorithm rules
- `app.js` — gestures, feedback and progress
- `test/engine.test.js` — unit tests

Run tests with Node.js 18 or newer:

```sh
node --test
```

Contributions are welcome! Open an issue or pull request for new algorithms, accessibility improvements, or bug fixes.

## License

[MIT](LICENSE).
