# Nuxt 3 Image Cropper - Implementation Plan
**Date:** 2025-12-01 | **Status:** In Progress (Phase 03 Review Done) | **Priority:** High

---

## Overview

Japanese image cropper app with purple gradient UI. Features: drag/drop upload, aspect ratio presets, cropping modal, gallery with localStorage persistence.

**Latest Status:** Phase 04 review complete - 2 CRITICAL security issues found (XSS + JSON validation)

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
| 02 | [phase-02-upload-component.md](./phase-02-upload-component.md) | ImageUploader with drag/drop | ✅ DONE |
| 03 | [phase-03-cropper-modal.md](./phase-03-cropper-modal.md) | CropperModal with aspect ratios | ✅ REVIEW DONE |
| 04 | [phase-04-gallery-component.md](./phase-04-gallery-component.md) | ImageGallery with badges | ✅ REVIEW DONE |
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

### Phase 03 Review (2025-12-01)

**Status:** ✅ PASS with 1 HIGH priority issue
**Critical Issues:** 0
**High Priority:** 1 (memory leak - cropper not cleaned up)
**Medium Priority:** 4 (accessibility, type safety, performance, UX)
**Low Priority:** 3 (DRY, console.log, stricter typing)

**Key Findings:**
1. H1: Memory leak risk - cropper instance not cleaned up on unmount
2. M2: Missing keyboard navigation + focus trap + ARIA labels
3. M3: Canvas toDataURL not optimized for large images
4. All Phase 03 requirements completed (except grid overlay needs visual verification)

**Recommended Actions:**
1. Fix H1 before Phase 04 (30 min)
2. Verify 3x3 grid overlay works (10 min)
3. Fix M2 accessibility (45 min) - defer to Phase 05
4. Remove console.log (2 min)

**Report:** [Phase 03 Code Review](./reports/code-reviewer-251201-phase03-cropper.md)

### Phase 04 Review (2025-12-01)

**Status:** ⚠️ PASS with 2 CRITICAL issues
**Critical Issues:** 2 (XSS via data URLs, JSON.parse without validation)
**High Priority:** 4 (quota exceeded, memory leak, race condition, accessibility)
**Medium Priority:** 6 (TypeScript, delete undo, loading state, i18n, compression, filename)
**Low Priority:** 3 (console.error, magic string, keyboard nav)

**Key Findings:**
1. C1: Stored XSS - malicious data URLs can execute JavaScript
2. C2: JSON.parse without validation - prototype pollution risk
3. H1: Silent failure on localStorage quota exceeded
4. H2: Memory leak - unlimited base64 images in memory
5. All Phase 04 requirements completed (gallery, badges, persistence, delete, download)

**Security:** ❌ FAIL OWASP A03 (Injection) + A08 (Data Integrity)

**Recommended Actions:**
1. Fix C1: Add data URL validation (30 min)
2. Fix C2: Add JSON.parse validation (20 min)
3. Fix H1-H4: Quota alerts, image limit, tab sync, aria-live (32 min)
4. Total: ~1.5 hours for blocking issues

**Report:** [Phase 04 Code Review](./reports/code-reviewer-251201-phase04-gallery.md)
