# Phase 05: Integration Testing
**Date:** 2025-12-01 | **Priority:** High | **Status:** Pending

---

## Context Links

- [Main Plan](./plan.md)
- [Phase 04: Gallery Component](./phase-04-gallery-component.md)

---

## Overview

Connect all components on index.vue, test complete E2E flow, verify mobile responsiveness, and ensure production readiness.

---

## Key Insights

1. State flows: Uploader -> Modal -> Gallery
2. Modal controlled by parent page state
3. Gallery auto-updates via shared composable
4. Mobile testing critical for touch interactions

---

## Requirements

- [x] All components integrated on index.vue
- [x] Complete upload -> crop -> save flow works
- [x] Modal opens/closes correctly
- [x] Gallery updates after save
- [x] Mobile responsive design
- [x] Touch-friendly crop interactions
- [x] Error handling for edge cases

---

## Architecture

```
index.vue (Page Controller)
├── State
│   ├── isModalOpen: boolean
│   ├── currentImage: string | null
├── Components
│   ├── ImageUploader
│   │   └── @file-selected -> open modal
│   ├── CropperModal
│   │   ├── @close -> close modal
│   │   └── @save -> save to gallery
│   └── ImageGallery
│       └── (auto-updates via composable)
```

---

## Related Code Files

| File | Purpose |
|------|---------|
| `app/pages/index.vue` | Main page integration |
| `app/components/*.vue` | All components |
| `app/composables/*.ts` | All composables |

---

## Implementation Steps

### 1. Complete index.vue Integration

```vue
<!-- app/pages/index.vue -->
<template>
  <div class="min-h-screen p-4 md:p-8">
    <!-- Header -->
    <header class="text-center mb-8">
      <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
        画像クロッパー
      </h1>
      <p class="text-purple-200 text-sm md:text-base">
        画像をアップロードしてクロップしましょう
      </p>
    </header>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto space-y-8">
      <!-- Upload Zone -->
      <ImageUploader @file-selected="handleFileSelected" />

      <!-- Gallery -->
      <ImageGallery />
    </main>

    <!-- Cropper Modal -->
    <CropperModal
      :is-open="isModalOpen"
      :image-src="currentImageSrc"
      @close="handleModalClose"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
const { addImage } = useCroppedImages()

// Modal state
const isModalOpen = ref(false)
const currentImageSrc = ref('')

// Handle file selection from uploader
const handleFileSelected = (_file: File, dataUrl: string) => {
  currentImageSrc.value = dataUrl
  isModalOpen.value = true
}

// Handle modal close
const handleModalClose = () => {
  isModalOpen.value = false
  currentImageSrc.value = ''
}

// Handle save from cropper
const handleSave = (croppedDataUrl: string, aspectRatio: string) => {
  addImage(croppedDataUrl, aspectRatio)
  handleModalClose()
}
</script>
```

### 2. E2E Flow Test Checklist

**Manual Testing Steps:**

1. **Upload Flow**
   - [ ] Click upload zone -> file picker opens
   - [ ] Select valid image -> modal opens
   - [ ] Select invalid file -> error shown
   - [ ] Drag-drop image -> modal opens

2. **Crop Flow**
   - [ ] Modal shows selected image
   - [ ] All 5 aspect ratios clickable
   - [ ] Ratio change updates crop area
   - [ ] Crop area draggable
   - [ ] Crop area resizable
   - [ ] Grid overlay visible
   - [ ] Cancel closes modal
   - [ ] Save adds to gallery

3. **Gallery Flow**
   - [ ] New image appears in gallery
   - [ ] Ratio badge shows correct value
   - [ ] Delete removes image
   - [ ] Download works
   - [ ] Refresh preserves images

### 3. Mobile Responsiveness Testing

```css
/* Verify these breakpoints work */
@media (max-width: 640px) {
  /* Upload zone */
  .upload-zone {
    @apply p-6; /* Smaller padding */
  }

  /* Modal */
  .modal-content {
    @apply m-2 max-h-[95vh];
  }

  /* Gallery grid */
  .gallery-grid {
    @apply grid-cols-2; /* 2 columns on mobile */
  }
}
```

### 4. Touch Interaction Testing

Test on actual devices or Chrome DevTools mobile emulation:

- [ ] Touch to upload works
- [ ] Crop area touch-drag works
- [ ] Crop handles touch-resize works
- [ ] Pinch-zoom (if supported)
- [ ] Buttons have adequate touch targets (44x44px min)

### 5. Error Handling Verification

| Scenario | Expected Behavior |
|----------|-------------------|
| Invalid file type | Error message shown |
| File too large | Error message shown |
| FileReader fails | Error message shown |
| Canvas export fails | Error logged, graceful fail |
| localStorage full | Warning, suggest delete |

### 6. Performance Testing

```javascript
// Add to composable for debugging
const logPerformance = () => {
  console.log('Images count:', images.value.length)
  console.log('Storage estimate:', estimateStorageSize(images.value))
}
```

Test scenarios:
- [ ] 10 images - smooth
- [ ] 25 images - acceptable
- [ ] 50+ images - consider optimization

---

## Todo List

- [ ] Complete index.vue integration code
- [ ] Test upload click flow
- [ ] Test upload drag-drop flow
- [ ] Test file validation
- [ ] Test modal open/close
- [ ] Test all 5 aspect ratios
- [ ] Test crop manipulation
- [ ] Test save to gallery
- [ ] Test localStorage persistence
- [ ] Test image deletion
- [ ] Test download functionality
- [ ] Test mobile responsiveness (320px, 375px, 414px)
- [ ] Test touch interactions
- [ ] Test error scenarios
- [ ] Test with 10+ images
- [ ] Build for production: `npm run build`
- [ ] Test production build locally

---

## Success Criteria

1. Complete flow works without errors
2. All components render correctly
3. State syncs across components
4. localStorage persists data
5. Mobile layout is usable
6. Touch interactions work
7. Production build succeeds
8. No console errors/warnings

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| State desync | Use shared composable, verify with devtools |
| Modal z-index issues | Use Teleport to body |
| Mobile touch conflicts | Test on real devices |
| Build errors | Check TypeScript strict mode |
| SSR hydration | Verify ClientOnly usage |

---

## Security Considerations

- All processing client-side
- No data leaves the browser
- localStorage cleared on browser data clear

---

## Production Checklist

- [ ] Remove console.logs
- [ ] Add meta tags (title, description, og:image)
- [ ] Add favicon
- [ ] Test lighthouse score (target: 90+)
- [ ] Verify CORS if deploying to CDN
- [ ] Consider PWA for offline support (future)

---

## Known Limitations

1. **No server persistence** - images lost if localStorage cleared
2. **No sharing** - images cannot be shared via URL
3. **No cloud backup** - single device only
4. **Browser support** - modern browsers only (Chrome 90+, Safari 14+, Firefox 88+)

---

## Next Steps (Post-MVP)

Future enhancements (out of scope for MVP):
- [ ] Image compression before storage
- [ ] IndexedDB for larger galleries
- [ ] Cloud sync option
- [ ] Multiple image upload
- [ ] Batch crop operations
- [ ] Undo/redo in cropper
- [ ] PWA offline support

---

## Unresolved Questions

1. **Analytics:** Track usage? Out of scope for MVP
2. **Error reporting:** Sentry integration? Future consideration
3. **i18n:** Multi-language support? Currently Japanese only
