# Phase 02: Create CropperJS Modal

**Parent:** [plan.md](./plan.md)
**Dependencies:** Phase 01
**Status:** Done
**Completed:** 2025-12-04

---

## Overview

Create `CropperModalCropperJs.vue` matching existing CropperModal UI.

---

## Key Differences from CropperModal.vue

| Aspect | CropperModal | CropperModalCropperJs |
|--------|--------------|----------------------|
| Import | `vue-advanced-cropper` | `cropperjs` |
| Init | `<Cropper>` component | `new Cropper(imgElement)` |
| Ratio | `stencilProps.aspectRatio` | `cropper.setAspectRatio()` |
| Output | `getResult().canvas` | `getCroppedCanvas()` |

---

## Implementation

**File:** `components/CropperModalCropperJs.vue`

1. Copy structure from `CropperModal.vue`
2. Replace cropper initialization with CropperJS API
3. Keep same aspect ratios, icons, styles

---

## CropperJS Key API

```typescript
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css'

// Init after image loads
const cropper = new Cropper(imageElement, {
  aspectRatio: 1,
  viewMode: 1,
  guides: true,  // 3x3 grid
})

// Change ratio
cropper.setAspectRatio(16/9)  // or NaN for free

// Get output
const canvas = cropper.getCroppedCanvas()
const dataUrl = canvas.toDataURL('image/jpeg', 0.9)

// Cleanup
cropper.destroy()
```

---

## Files

- `components/CropperModalCropperJs.vue` (new)
