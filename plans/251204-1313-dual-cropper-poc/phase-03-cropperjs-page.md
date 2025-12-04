# Phase 03: Create CropperJS Page

**Parent:** [plan.md](./plan.md)
**Dependencies:** Phase 02
**Status:** Done
**Completed:** 2025-12-04

---

## Overview

Create `/cropperjs` page - clone of `index.vue` using CropperModalCropperJs.

---

## Implementation

**File:** `pages/cropperjs.vue`

1. Copy `pages/index.vue`
2. Change title to indicate CropperJS method
3. Replace `<CropperModal>` with `<CropperModalCropperJs>`

---

## Changes from index.vue

```diff
- <h1>画像クロッパー</h1>
+ <h1>画像クロッパー (CropperJS)</h1>

- <CropperModal
+ <CropperModalCropperJs
```

---

## Files

- `pages/cropperjs.vue` (new)

---

## Test

1. `pnpm dev`
2. Visit `http://localhost:3000/cropperjs`
3. Upload image, crop, save
4. Verify appears in gallery
5. Visit `http://localhost:3000/` - same gallery shown
