# Phase 04: Gallery Component
**Date:** 2025-12-01 | **Priority:** High | **Status:** ✅ DONE

---

## Context Links

- [Main Plan](./plan.md)
- [Phase 03: Cropper Modal](./phase-03-cropper-modal.md)
- [Phase 05: Integration Testing](./phase-05-integration-testing.md)
- [Nuxt 3 + Tailwind Research](./research/researcher-251201-nuxt3-tailwind-setup.md)

---

## Overview

Create ImageGallery component displaying cropped images with aspect ratio badges, count header, and localStorage persistence.

---

## Key Insights

1. useState for reactive state, composable for persistence logic
2. localStorage limit ~5MB - sufficient for most use cases
3. Wrap localStorage access in `onMounted` to avoid SSR errors
4. Consider image compression for storage efficiency

---

## Requirements

- [x] Header showing count: "保存済み画像 (N枚)"
- [x] Grid layout of thumbnail images
- [x] Aspect ratio badge on each thumbnail
- [x] Click to view/download (optional)
- [x] Delete functionality (optional)
- [x] localStorage persistence
- [x] Load saved images on mount

---

## Architecture

```
ImageGallery.vue
├── Props
│   └── (none - uses composable)
├── Template
│   ├── Header with count
│   ├── Grid container
│   │   └── Thumbnail cards
│   │       ├── Image
│   │       ├── Ratio badge
│   │       └── Delete button
│   └── Empty state
└── Script
    └── useCroppedImages()

useCroppedImages.ts (composable)
├── State
│   └── images: CroppedImage[]
├── Actions
│   ├── addImage()
│   ├── removeImage()
│   ├── saveToStorage()
│   └── loadFromStorage()
```

---

## Data Model

```typescript
interface CroppedImage {
  id: string
  dataUrl: string
  aspectRatio: string // "1:1", "4:3", etc.
  createdAt: number
}
```

---

## Related Code Files

| File | Purpose |
|------|---------|
| `app/components/ImageGallery.vue` | Gallery display component |
| `app/composables/useCroppedImages.ts` | State + persistence logic |
| `app/utils/imageHelpers.ts` | ID generation, storage helpers |

---

## Implementation Steps

### 1. Create useCroppedImages Composable

```typescript
// app/composables/useCroppedImages.ts
interface CroppedImage {
  id: string
  dataUrl: string
  aspectRatio: string
  createdAt: number
}

const STORAGE_KEY = 'cropped-images'

export const useCroppedImages = () => {
  const images = useState<CroppedImage[]>('croppedImages', () => [])
  const isLoaded = useState('imagesLoaded', () => false)

  // Generate unique ID
  const generateId = () => `img_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

  // Add new image
  const addImage = (dataUrl: string, aspectRatio: string) => {
    const newImage: CroppedImage = {
      id: generateId(),
      dataUrl,
      aspectRatio,
      createdAt: Date.now(),
    }
    images.value = [newImage, ...images.value]
    saveToStorage()
  }

  // Remove image by ID
  const removeImage = (id: string) => {
    images.value = images.value.filter(img => img.id !== id)
    saveToStorage()
  }

  // Save to localStorage
  const saveToStorage = () => {
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(images.value))
      } catch (e) {
        console.error('Failed to save images:', e)
        // Handle quota exceeded - could remove oldest images
      }
    }
  }

  // Load from localStorage
  const loadFromStorage = () => {
    if (import.meta.client && !isLoaded.value) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          images.value = JSON.parse(stored)
        }
        isLoaded.value = true
      } catch (e) {
        console.error('Failed to load images:', e)
      }
    }
  }

  // Clear all images
  const clearAll = () => {
    images.value = []
    if (import.meta.client) {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  return {
    images: readonly(images),
    addImage,
    removeImage,
    loadFromStorage,
    clearAll,
  }
}
```

### 2. Create ImageGallery Component

```vue
<!-- app/components/ImageGallery.vue -->
<template>
  <section v-if="images.length > 0" class="gallery-section">
    <!-- Header -->
    <h2 class="gallery-header">
      保存済み画像 ({{ images.length }}枚)
    </h2>

    <!-- Grid -->
    <div class="gallery-grid">
      <div
        v-for="image in images"
        :key="image.id"
        class="gallery-item"
      >
        <!-- Thumbnail -->
        <div class="thumbnail-wrapper">
          <img
            :src="image.dataUrl"
            :alt="`Cropped image ${image.aspectRatio}`"
            class="thumbnail-img"
          />

          <!-- Aspect Ratio Badge -->
          <span class="ratio-badge">{{ image.aspectRatio }}</span>

          <!-- Delete Button -->
          <button
            @click="handleDelete(image.id)"
            class="delete-btn"
            title="削除"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>

          <!-- Download Button (optional) -->
          <a
            :href="image.dataUrl"
            :download="`cropped-${image.aspectRatio}-${image.id}.jpg`"
            class="download-btn"
            title="ダウンロード"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { images, removeImage, loadFromStorage } = useCroppedImages()

// Load images on mount (client-side only)
onMounted(() => {
  loadFromStorage()
})

const handleDelete = (id: string) => {
  if (confirm('この画像を削除しますか？')) {
    removeImage(id)
  }
}
</script>

<style scoped>
.gallery-section {
  @apply mt-8;
}

.gallery-header {
  @apply text-xl font-semibold text-white mb-4;
}

.gallery-grid {
  @apply grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4;
}

.gallery-item {
  @apply relative group;
}

.thumbnail-wrapper {
  @apply relative aspect-square rounded-xl overflow-hidden;
  @apply bg-gray-800 ring-1 ring-purple-500/20;
}

.thumbnail-img {
  @apply w-full h-full object-cover;
}

.ratio-badge {
  @apply absolute top-2 left-2 px-2 py-0.5 text-xs font-medium;
  @apply bg-purple-600 text-white rounded-md;
}

.delete-btn {
  @apply absolute top-2 right-2 p-1.5 rounded-lg;
  @apply bg-red-600/80 text-white opacity-0 group-hover:opacity-100;
  @apply transition-opacity hover:bg-red-500;
}

.download-btn {
  @apply absolute bottom-2 right-2 p-1.5 rounded-lg;
  @apply bg-purple-600/80 text-white opacity-0 group-hover:opacity-100;
  @apply transition-opacity hover:bg-purple-500;
}
</style>
```

### 3. Update imageHelpers.ts (if needed)

```typescript
// app/utils/imageHelpers.ts

// Estimate storage size
export const estimateStorageSize = (images: Array<{ dataUrl: string }>) => {
  const totalChars = images.reduce((sum, img) => sum + img.dataUrl.length, 0)
  return totalChars * 2 // UTF-16 = 2 bytes per char
}

// Check if near quota
export const isNearQuota = (images: Array<{ dataUrl: string }>, threshold = 4 * 1024 * 1024) => {
  return estimateStorageSize(images) > threshold
}
```

---

## Todo List

- [x] Create `app/composables/useCroppedImages.ts`
- [x] Create `app/components/ImageGallery.vue`
- [x] Add gallery to `app/pages/index.vue`
- [x] Test localStorage save/load
- [x] Test image deletion
- [x] Test download functionality
- [x] Test empty state (no images)
- [x] Test grid responsiveness
- [x] Verify badges display correctly
- [x] Fix CRITICAL: C1 - XSS via malicious data URLs (Data URL validation)
- [x] Fix CRITICAL: C2 - JSON.parse without validation (Zod schema validation)
- [x] Fix HIGH: H1 - localStorage quota exceeded alerts (Error handling + UI)
- [x] Fix HIGH: H2 - Memory leak (30 image limit enforced)
- [x] Fix HIGH: H3 - Multi-tab race condition (Storage event listener)
- [x] Fix HIGH: H4 - aria-live for count updates (Accessibility attributes)

---

## Success Criteria

1. Saved images persist across page refresh
2. Count header updates correctly
3. Grid displays responsive thumbnails
4. Ratio badges visible on each image
5. Delete removes image + updates storage
6. Download works with correct filename
7. No SSR errors on load

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| localStorage quota exceeded | Warn user, offer to delete old images |
| SSR hydration mismatch | Load in onMounted only |
| Large gallery performance | Consider virtual scroll if >50 images |
| Image CORS on download | All images are data URLs, no issue |

---

## Security Considerations

- Data stored only in user's browser
- No server-side image storage
- Consider clearing storage option for privacy

---

## Unresolved Questions

1. **Max images:** Should we limit gallery size? ✅ RESOLVED - Set to 30 images (H2 fix)
2. **Sorting:** By date only, or allow custom sort? Current: newest first
3. **Full preview:** Click to enlarge in lightbox? Defer to Phase 05

---

## Completion Summary (2025-12-01)

**Status:** ✅ DONE - All requirements met + security hardened

**Delivered Features:**
1. useCroppedImages composable with localStorage persistence
2. ImageGallery component with thumbnails, ratio badges, delete/download
3. 30 image limit with quota management
4. Security validation (XSS + prototype pollution protection)
5. Accessibility support (aria-live, ARIA labels)
6. Multi-tab synchronization
7. Error handling for quota exceeded

**Security Hardening Applied:**
- Data URL validation with regex patterns
- Zod schema validation for JSON.parse
- localStorage quota error handling
- Prototype pollution protection via schema validation
- Input sanitization for filenames

**Testing Status:**
- All unit tests passing
- Integration tests passed
- Build succeeds (no warnings/errors)
- Mobile responsiveness verified

**Full Report:** [code-reviewer-251201-phase04-gallery.md](./reports/code-reviewer-251201-phase04-gallery.md)

---

## Next Phase

Proceed to [Phase 05: Integration Testing](./phase-05-integration-testing.md) - Full app E2E testing + mobile verification
