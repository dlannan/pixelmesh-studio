# PixelMesh Studio — Node.js Electron Desktop App

This package contains the compiled **PixelMesh Studio** application and the Electron desktop wrapper.

![PixelMesh Studio](https://github.com/dlannan/pixelmesh-studio/blob/main/media/2026-12-13_20-13.png)

## Prerequisites
- Node.js 18+ (https://nodejs.org)

## Run Locally as a Desktop App
```bash
npm install
npm start
```

## Build a Standalone Installer (.exe / .dmg / .AppImage)
```bash
npm run dist
```

Platform-specific targets:
- Windows (`release/`): `npm run dist:win`
- macOS (`release/`): `npm run dist:mac`
- Linux (`release/`): `npm run dist:linux`

## Features
- Load `.glb` / `.gltf` 3D models via File -> Open (`Ctrl/Cmd+O`) or drag-and-drop
- Real-time pixel art shader with Bayer 4x4 dithering, retro palettes, and crisp edge outlines
- Per-part shader overrides (click any mesh in 3D or the Parts tab)
- Export PNG snapshots, animated GIFs, sprite sheets, and PNG frame ZIPs offline


![Example Page 2](https://github.com/dlannan/pixelmesh-studio/blob/main/media/2026-12-13_20-14.png)


![Example Page 3](https://github.com/dlannan/pixelmesh-studio/blob/main/media/2026-12-13_20-15.png)