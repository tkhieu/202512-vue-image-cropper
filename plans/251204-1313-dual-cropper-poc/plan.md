# Dual Cropper POC Implementation Plan

**Created:** 2025-12-04
**Status:** Completed
**Completed:** 2025-12-04
**Path:** `plans/251204-1313-dual-cropper-poc/`

---

## Overview

POC to compare two cropper libraries via separate pages:
- **Page A:** `/` - vue-advanced-cropper (current, no changes)
- **Page B:** `/cropperjs` - cropperjs implementation

---

## Architecture (KISS)

```
pages/
├── index.vue              # Existing (no changes)
└── cropperjs.vue          # New page (clone with cropperjs)

components/
├── CropperModal.vue       # Existing (no changes)
└── CropperModalCropperJs.vue  # New modal for cropperjs
```

**Shared (no changes):**
- `ImageUploader.vue`
- `ImageGallery.vue`
- `useCroppedImages.ts`
- `useImageFile.ts`

---

## Implementation Phases

| Phase | Name | Status | File |
|-------|------|--------|------|
| 01 | Install cropperjs | Done | [phase-01-install-cropperjs.md](./phase-01-install-cropperjs.md) |
| 02 | Create CropperJS Modal | Done | [phase-02-cropperjs-modal.md](./phase-02-cropperjs-modal.md) |
| 03 | Create CropperJS Page | Done | [phase-03-cropperjs-page.md](./phase-03-cropperjs-page.md) |

---

## Research References

- [researcher-01-cropperjs-api.md](./research/researcher-01-cropperjs-api.md)
- [researcher-02-ui-patterns.md](./research/researcher-02-ui-patterns.md)

---

## Success Criteria

1. `/` works as before (vue-advanced-cropper)
2. `/cropperjs` works identically (cropperjs)
3. Both save to same gallery (shared localStorage)
4. Same purple UI theme

---

## Comparison After POC

Navigate between:
- `http://localhost:3000/` → Advanced Cropper
- `http://localhost:3000/cropperjs` → CropperJS
