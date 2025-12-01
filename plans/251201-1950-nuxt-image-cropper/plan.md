# Nuxt 3 Image Cropper - Implementation Plan
**Date:** 2025-12-01 | **Status:** In Progress (Phase 01 Done) | **Priority:** High

---

## Overview

Japanese image cropper app with purple gradient UI. Features: drag/drop upload, aspect ratio presets, cropping modal, gallery with localStorage persistence.

**Tech Stack:**
- Nuxt 3 + TypeScript
- TailwindCSS (purple theme)
- vue-advanced-cropper@^2
- useState (state management)
- localStorage (persistence)

---

## Research References

- [Vue Cropper Libraries](./research/researcher-01-vue-cropper-libraries.md)
- [Nuxt 3 + Tailwind Setup](./research/researcher-251201-nuxt3-tailwind-setup.md)

---

## Target Features

1. **Upload Zone** - Dashed border, click/drag-drop, Japanese empty state
2. **Crop Modal** - Dark overlay, 5 aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16), 3x3 grid
3. **Gallery** - Thumbnail grid, ratio badges, count header

---

## Phases

| Phase | File | Description | Status |
|-------|------|-------------|--------|
| 01 | [phase-01-project-setup.md](./phase-01-project-setup.md) | Nuxt init, Tailwind, cropper install | ✅ DONE |
| 02 | [phase-02-upload-component.md](./phase-02-upload-component.md) | ImageUploader with drag/drop | Pending |
| 03 | [phase-03-cropper-modal.md](./phase-03-cropper-modal.md) | CropperModal with aspect ratios | Pending |
| 04 | [phase-04-gallery-component.md](./phase-04-gallery-component.md) | ImageGallery with badges | Pending |
| 05 | [phase-05-integration-testing.md](./phase-05-integration-testing.md) | Integration and mobile testing | Pending |

---

## File Structure (Final)

```
app/
├── components/
│   ├── ImageUploader.vue
│   ├── CropperModal.vue
│   └── ImageGallery.vue
├── composables/
│   ├── useCroppedImages.ts
│   └── useImageFile.ts
├── utils/
│   └── imageHelpers.ts
├── pages/
│   └── index.vue
└── assets/
    └── css/
        └── main.css
```

---

## Key Decisions

1. **Cropper:** vue-advanced-cropper (best maintained, TS native)
2. **State:** useState over Pinia (simple app, KISS principle)
3. **Storage:** localStorage (sufficient for image gallery)
4. **SSR:** Wrap cropper in `<ClientOnly>`

---

## Estimated Timeline

- Phase 01: 30 min (Setup) + 10 min (Critical fixes) = 40 min
- Phase 02: 45 min
- Phase 03: 60 min
- Phase 04: 30 min
- Phase 05: 45 min
- **Total:** ~3.5 hours

---

## Code Review Summary

### Phase 01 Review (2025-12-01)

**Status:** ✅ DONE - All criteria met
**Fixes Applied:**
1. Created root `tsconfig.json`
2. Downgraded to Nuxt 3.8.2 for Node.js 20.9.0 compatibility
3. Added npm overrides for @vue-macros/common

**Note:** Security vulnerabilities inherent to Nuxt 3.8.2 (trade-off for Node.js compatibility)

**Report:** [Phase 01 Code Review](./reports/code-reviewer-251201-phase01-setup.md)
