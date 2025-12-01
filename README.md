# 画像クロッパー (Image Cropper)

A Japanese image cropper application built with Nuxt 3, featuring a beautiful purple gradient UI.

## Features

- **Drag & Drop Upload** - Click or drag-drop images to upload (JPEG, PNG, WebP, GIF up to 10MB)
- **5 Aspect Ratios** - Preset ratios: 1:1, 4:3, 3:4, 16:9, 9:16
- **Interactive Cropping** - Drag, resize, and preview with 3x3 grid overlay
- **Image Gallery** - View saved crops with aspect ratio badges
- **Persistent Storage** - Images saved to localStorage (up to 30 images)
- **Security Hardened** - XSS protection, JSON validation, quota handling
- **Mobile Responsive** - Touch-friendly with adaptive grid layouts

## Tech Stack

- **Framework:** Nuxt 3.8.2 + TypeScript
- **Styling:** TailwindCSS (purple theme)
- **Cropper:** vue-advanced-cropper v2
- **State:** useState composables
- **Storage:** localStorage

## Project Structure

```
├── components/
│   ├── ImageUploader.vue    # Drag/drop upload zone
│   ├── CropperModal.vue     # Cropping modal with aspect ratios
│   └── ImageGallery.vue     # Gallery with thumbnails
├── composables/
│   ├── useCroppedImages.ts  # State management + localStorage
│   └── useImageFile.ts      # File validation utilities
├── pages/
│   └── index.vue            # Main page controller
└── assets/css/
    └── main.css             # Global styles
```

## Setup

Install dependencies using pnpm:

```bash
pnpm install
```

## Development

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Production

Build for production:

```bash
pnpm build
```

Preview production build:

```bash
pnpm preview
```

## TypeScript

Run type checking:

```bash
pnpm typecheck
```

## Browser Support

- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

## Known Limitations

- Client-side only (no server persistence)
- localStorage limited to ~5MB (30 images max)
- Single device storage (no cloud sync)

## License

MIT
