# 2026-11-28 device frames

## Goal

A phone or tablet board on the canvas is drawn inside a device body (bezel, rounded screen, camera, home indicator), so a mobile screen reads as a mobile screen at a glance.

## Approach

- Board first (`irsim-workflow`): `CanvasFrame` gets a prop `device` (`none`, `phone`, `tablet`). New state boards `CanvasFramePhone`, `CanvasFrameTablet`, `CanvasFrameTabletLandscape` are `dc-import` wrappers. `CanvasInspector` gets the Device row. The user confirms, then the code.
- The device body is drawn outside the board rect. The screen keeps the exact board size, so the board's media queries and `canvas.json` width and height stay the viewport size.
- Phone body: 12 px side bezel, 28 px top bezel with a camera pill, 20 px bottom bezel with a home indicator, outer radius 56 px, screen radius 44 px.
- Tablet body: 18 px bezel on every side, camera dot in the top bezel (the short side in landscape), outer radius 32 px, screen radius 18 px.
- The bezel sits inside the 80 px `GAP` between boards. Layout, snapping, tidy and placement keep using the board rect.
- The frame title row moves up by the top bezel. The selection, playing and commenting outlines go around the device body.
- `canvas.json` board entry gains `device?: 'phone' | 'tablet' | 'none'`. A set value wins. Without it, a guess: phone when the size equals a phone preset (390 x 844, 430 x 932) in either orientation, or when the width is a common phone width (360, 375, 390, 393, 402, 412, 414, 428, 430, 440) and height >= 1.6 x width. A 320 px side panel board is not a phone. Tablet only when the size equals a tablet preset (768 x 1024, 820 x 1180, 834 x 1194, 1024 x 1366) in either orientation.
- The inspector gets a Device select (Auto, Phone, Tablet, None) that writes `device` through the canvas API.
- The scrollbar fix from this branch (`support.js`) stays: a device screen shows no scrollbar.

## Decisions

- Bezel outside the rect: a bezel inside would shrink the viewport and break the board's breakpoints.
- Explicit field plus a narrow guess: a width-only guess would put a bezel on a 360 px menu or card board.
- Camera and home indicator live in the bezel, not over the screen: an island over the screen would hide the board's top 37 px.
- New tokens `--device` (`#14161a` in light and dark) and `--device-edge` (`--border-strong`): no existing token is dark in both themes. The tokens go into `ui-tokens.css`, `globals.css` and every board token block.
- Below 200 px on screen (`CanvasFrameCompact`, `CanvasFrameTiny`) the bezel stays, scaled with the canvas, and the camera and home indicator are dropped.

## Out of scope

- A device body in full screen Play (`CanvasPlayView` device presets). Follow-up epic if wanted.
- Laptop and desktop bodies.

## Milestones

1. Boards drawn and checked, user confirms.
2. Data: `device` field, guess, API write.
3. Frame and inspector UI.
4. Board and app compared in light and dark.

## Risks

- A board placed less than 28 px from another (by hand) shows the bezel over its neighbour. Accepted: the default gap is 80 px.
- Section bounds fit board rects, so a phone at a section edge has its bezel 12 to 28 px past the section padding. Section padding is checked in the board step.
- Thumbnails stay screen sized, no change.
