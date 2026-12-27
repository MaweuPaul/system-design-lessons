# System design lessons

- `npm run dev` starts a live preview, `npm run build` makes the website in `dist`, `npm run build:single` makes one self-contained page in `dist-single`.

| Folder | What is in it |
| --- | --- |
| `src/build` | The "Build it yourself" exercises: the tasks, the traffic simulator and the board |
| `src/lessons` | One file per lesson. `index.js` explains the format and sets the menu order; `guides.js` holds the explanations, key words and sources; `machines.js` holds the mini lesson behind each machine and `inside.js` its animation |
| `src/pages` | The home page and the lesson page |
| `src/stage` | The diagram: `objects.jsx` draws the machines, `iso.jsx` the 3D shapes, `Stage.jsx` moves the messages, `City.jsx` is the home page picture |
| `src/components` | Header and menu, step panel, wait bar, try-it controls, step list |
| `src/hooks` | Current step, progress, keyboard |
| `src/styles` | Colours and type, layout, diagram, object animations |
| `design` | The Google Stitch design (`stitch-light.png` is the current one), the plan and the fact check |
| `archive` | The first single-page version and the earlier blue theme |
