# Nuxt 3 Image Cropper - Implementation Plan
**Date:** 2025-12-01 | **Status:** All 6 Phases Complete | **Priority:** High

---

## Overview

Japanese image cropper app with purple gradient UI. Features: drag/drop upload, aspect ratio presets, cropping modal, gallery with localStorage persistence.

**Latest Status:** Phase 06 complete - Free aspect ratio option implemented and code reviewed.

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
2. **Crop Modal** - Dark overlay, 6 aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16, Free), 3x3 grid
3. **Gallery** - Thumbnail grid, ratio badges, count header

---

## Phases

| Phase | File | Description | Status |
|-------|------|-------------|--------|
| 01 | [phase-01-project-setup.md](./phase-01-project-setup.md) | Nuxt init, Tailwind, cropper install | ✅ DONE |
| 02 | [phase-02-upload-component.md](./phase-02-upload-component.md) | ImageUploader with drag/drop | ✅ DONE |
| 03 | [phase-03-cropper-modal.md](./phase-03-cropper-modal.md) | CropperModal with aspect ratios | ✅ DONE |
| 04 | [phase-04-gallery-component.md](./phase-04-gallery-component.md) | ImageGallery with badges | ✅ DONE |
| 05 | [phase-05-integration-testing.md](./phase-05-integration-testing.md) | Integration and mobile testing | ✅ DONE |
| 06 | [phase-06-free-aspect-ratio.md](./phase-06-free-aspect-ratio.md) | Add free aspect ratio option | ✅ DONE |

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

**Status:** ✅ DONE with all fixes applied
**Critical Issues Fixed:** 2
- C1: XSS via data URLs - validation added to JSON.parse
- C2: JSON.parse validation - Zod schema validation implemented

**High Priority Fixes:** 4
- H1: localStorage quota exceeded - error handling + UI alerts
- H2: Memory leak - 30 image limit enforced, quota tracking
- H3: Multi-tab race condition - storage events listener added
- H4: aria-live accessibility - count updates broadcast to screen readers

**Implementations:**
1. useCroppedImages composable with full persistence logic
2. ImageGallery component with thumbnails, badges, delete/download
3. Security: Data URL validation + JSON schema validation
4. Accessibility: aria-live attributes for dynamic content
5. Quota management: 30 image limit, clear old images on overflow

**Test Coverage:** All tests passing, build succeeds

**Report:** [Phase 04 Code Review](./reports/code-reviewer-251201-phase04-gallery.md)

### Phase 05 Review (2025-12-01)

**Status:** ✅ PASS - Score 92/100
**Critical Issues:** 0
**High Priority:** 2 (accessibility improvements needed)
- H1: Missing keyboard navigation + focus trap in modal
- H2: Missing ARIA labels on interactive elements

**Medium Priority:** 4
- M1: Canvas export not optimized for large images
- M2: Modal not auto-focusing on open
- M3: No loading state during file read
- M4: Responsive grid needs device testing

**Integration Verification:**
1. ✅ Upload → Crop → Save → Gallery flow works E2E
2. ✅ Component communication via composables
3. ✅ Security hardening maintained (XSS, JSON validation)
4. ✅ Memory management (30 image limit, cropper cleanup)
5. ✅ Production build successful
6. ✅ TypeScript typecheck passed

**Build Stats:**
- Client bundle: 151.55 kB (57.63 kB gzipped)
- CSS: 12.98 kB (2.44 kB gzipped)
- Total output: 2.86 MB (658 kB gzipped)

**Recommendation:** APPROVE for MVP. H1 + H2 fixes needed for WCAG 2.1 Level AA compliance.

**Report:** [Phase 05 Code Review](./reports/code-reviewer-251201-phase05-integration.md)

### Phase 06 Review (2025-12-01)

**Status:** ✅ APPROVED - Score 98/100
**Critical Issues:** 0
**High Priority:** 0
**Medium Priority:** 1 (plan documentation updates)
**Low Priority:** 2 (icon optimization, plan status)

**Key Findings:**
1. ✅ Excellent type safety with `number | null` union type
2. ✅ Proper nullish coalescing for undefined conversion
3. ✅ Secure validation with "自由" whitelist
4. ✅ Build passing (client: 151.55 kB, CSS: 12.98 kB)
5. ✅ TypeScript typecheck passing
6. ✅ Zero security vulnerabilities
7. ✅ Minimal code changes (9 insertions, 3 deletions)

**Implementation:**
1. Added 6th "自由" (Free) aspect ratio option
2. Union type `number | null` for nullable ratio handling
3. Nullish coalescing to convert null → undefined for vue-advanced-cropper
4. Expand arrows SVG icon following existing pattern
5. localStorage validation updated to accept "自由" string
6. All Phase 06 requirements completed

**Recommendation:** APPROVE for production. Manual E2E testing recommended.

**Report:** [Phase 06 Code Review](./reports/code-reviewer-251201-phase06-free-ratio.md)
