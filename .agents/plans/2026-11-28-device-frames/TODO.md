# TODO

- [x] Tokens `--device`, `--device-edge` in the `CanvasFrame` board token block (and later in every board block)
- [x] `CanvasFrame` prop `device`; boards `CanvasFramePhone`, `CanvasFrameTablet`, `CanvasFrameTabletLandscape`; positions in `design/canvas.json`; rows in `AGENTS.md`
- [x] `CanvasInspector` Device row (Auto, Phone, Tablet, None)
- [x] `design_canvas check` on the changed boards and `canvas-app`; look at the screenshots
- [x] Stop: user confirms the boards
- [x] `lib/device-frame.ts`: `deviceOf(flag, width, height)` with the guess; tests
- [x] `canvas-pages.ts` reads `device`; `PlacedBoard.device`; canvas API writes it
- [x] `frame.tsx`: device body around the screen, title offset, outlines
- [x] `inspector.tsx`: Device select
- [x] Tokens in `ui-tokens.css`, `globals.css`, every board token block
- [x] `docs/01-runtime.md` and the `irsim-design` skill document `device`
- [x] Playwright: board vs app at the same width, light and dark
- [x] Affected tests, typecheck, lint
- [ ] Both page checks clean (design_canvas page check reports "the irsim server is not running"; single board checks pass)
