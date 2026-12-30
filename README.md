# Crop & Frame Studio

Crop local images to common aspect ratios with drag positioning, rule-of-thirds guides, and a configurable border.

![Crop & Frame Studio running in Electron](docs/demo.webp)

## Run locally

Install Node.js 24 and npm. From the repository directory, run:

```sh
npm ci
npm start
```

The first command installs the locked dependencies. The second opens the desktop window and may download the pinned Electron runtime on first launch. All artwork is processed locally. The app requires no account or API key.

## Use the app

Open a local raster image or start with the sample. Pick a square, portrait, widescreen, or classic aspect ratio. Drag to place the crop, use **Center crop** to reset its position, or toggle **Rule-of-thirds guides** to inspect the result. Set the frame width in output pixels. The preview and PNG place the frame outside the cropped image.

Images larger than 2400 pixels on their longest side are scaled on import. The selected aspect ratio applies inside the decorative border.

## Project layout

- `main.cjs` creates the Electron window and handles native export dialogs.
- `preload.cjs` exposes the small set of desktop operations available to the renderer.
- `app.js` manages shared controls, canvas input, and export encoding.
- `tool.js` contains this app's drawing and editing logic.

## Verify

```sh
npm test
node --test tool.test.js
```

The test starts an offscreen Electron window, changes a real editor control, verifies the resulting artwork, and checks the encoded export. On a headless Linux host with Xvfb, use `xvfb-run -a npm test`.

## Exact crop anchors

Choose one of nine crop anchors to align both axes exactly. The anchor follows changes to zoom and aspect ratio. Drag to switch to free placement or center the crop to restore the middle preset.

![Web preview of the new controls](docs/study.webp)
