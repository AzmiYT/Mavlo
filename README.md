# Mavlo Studio

**Websites, made simple.**

Mavlo is a visual website assembler focused on making page building approachable. Use ready-made sections when they help, or build with individual elements and customize them.

## Current editor features

- Add, select, reorder and delete website elements
- Structure and content library, including simple headers, free text, containers and shapes
- Free-position text boxes with editable position and width
- Image blocks with local image upload (up to 1.5 MB per image) or image URL
- Image fit, dimensions, text and background color, and text alignment controls
- Per-element entrance animations
- Adjustable page widths and desktop/mobile canvas previews
- Multiple pages, project naming and local project library
- Preview mode, keyboard shortcuts, undo and redo
- HTML import for supported text/content elements and single-page HTML export

## Important limitations

- Projects and uploaded image data are stored in this browser on this device. They are not cloud-synced.
- The image upload limit is 1.5 MB per image to reduce browser storage issues.
- HTML import converts supported elements; it does not preserve arbitrary source CSS or JavaScript.
- HTML export currently exports the active page, not a multi-page website bundle.
- Publishing to a hosted Mavlo website address, accounts, cloud storage and collaborative editing are not implemented yet.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Stack

- React 18
- Vite 6
- JavaScript
- CSS
- Lucide icons

Mavlo is under active development. Features are shipped incrementally and the limitations above describe the current prototype honestly.
