# Phase 03: Cropper Modal
**Date:** 2025-12-01 | **Priority:** Critical | **Status:** Pending

---

## Context Links

- [Main Plan](./plan.md)
- [Phase 02: Upload Component](./phase-02-upload-component.md)
- [Phase 04: Gallery Component](./phase-04-gallery-component.md)
- [Vue Cropper Research](./research/researcher-01-vue-cropper-libraries.md)

---

## Overview

Create CropperModal with vue-advanced-cropper, 5 aspect ratio presets, dark overlay, 3x3 grid overlay, and save/cancel actions.

---

## Key Insights

1. **Must use `<ClientOnly>`** - vue-advanced-cropper uses browser APIs
2. Aspect ratio controlled via `stencilProps.aspectRatio`
3. Grid overlay requires custom stencil component or CSS override
4. Canvas output via `cropper.getCanvas()`
5. Coordinates available via `cropper.getResult()`

---

## Requirements

- [x] Dark modal overlay
- [x] Header: "画像をクロップ" with close button
- [x] 5 aspect ratio buttons: 1:1, 4:3, 3:4, 16:9, 9:16
- [x] Device icons on ratio buttons
- [x] Selected ratio highlighted purple
- [x] Draggable/resizable crop area
- [x] 3x3 grid overlay on crop area
- [x] Semi-transparent mask outside crop
- [x] Cancel and Save buttons (purple)
- [x] Emit cropped image data on save

---

## Architecture

```
CropperModal.vue
├── Props
│   ├── isOpen: boolean
│   └── imageSrc: string
├── Template
│   ├── Modal overlay
│   ├── Header (title + close)
│   ├── Aspect ratio selector
│   ├── Cropper (vue-advanced-cropper)
│   └── Footer (cancel + save)
├── Script
│   ├── Aspect ratio state
│   ├── Cropper ref
│   └── Save handler
└── Emits
    ├── @close
    └── @save(dataUrl, aspectRatio)
```

---

## Aspect Ratio Config

| Label | Ratio | Icon | Use Case |
|-------|-------|------|----------|
| 1:1 | 1 | Square | Profile pics |
| 4:3 | 4/3 | Landscape | Standard photos |
| 3:4 | 3/4 | Portrait | Portrait photos |
| 16:9 | 16/9 | Widescreen | YouTube, desktop |
| 9:16 | 9/16 | Phone | Stories, TikTok |

---

## Related Code Files

| File | Purpose |
|------|---------|
| `app/components/CropperModal.vue` | Main modal component |
| `app/components/AspectRatioButton.vue` | Ratio selector button (optional, inline OK) |

---

## Implementation Steps

### 1. Create Aspect Ratio Config

```typescript
// Inside CropperModal.vue or separate file
interface AspectRatioOption {
  label: string
  ratio: number
  icon: string // SVG path or component
}

const aspectRatios: AspectRatioOption[] = [
  { label: '1:1', ratio: 1, icon: 'square' },
  { label: '4:3', ratio: 4/3, icon: 'landscape' },
  { label: '3:4', ratio: 3/4, icon: 'portrait' },
  { label: '16:9', ratio: 16/9, icon: 'widescreen' },
  { label: '9:16', ratio: 9/16, icon: 'phone' },
]
```

### 2. Create CropperModal Component

```vue
<!-- app/components/CropperModal.vue -->
<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-content">
          <!-- Header -->
          <header class="modal-header">
            <h2 class="text-xl font-bold text-white">画像をクロップ</h2>
            <button @click="$emit('close')" class="close-btn">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <!-- Aspect Ratio Selector -->
          <div class="aspect-selector">
            <button
              v-for="ar in aspectRatios"
              :key="ar.label"
              :class="['aspect-btn', { active: selectedRatio === ar.ratio }]"
              @click="selectedRatio = ar.ratio"
            >
              <component :is="getIcon(ar.icon)" class="w-5 h-5" />
              <span>{{ ar.label }}</span>
            </button>
          </div>

          <!-- Cropper -->
          <div class="cropper-container">
            <ClientOnly>
              <Cropper
                ref="cropperRef"
                :src="imageSrc"
                :stencil-props="stencilProps"
                :default-boundaries="defaultBoundaries"
                class="cropper"
              />
            </ClientOnly>
          </div>

          <!-- Footer -->
          <footer class="modal-footer">
            <button @click="$emit('close')" class="btn-cancel">
              キャンセル
            </button>
            <button @click="handleSave" class="btn-save">
              保存
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

interface Props {
  isOpen: boolean
  imageSrc: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  save: [dataUrl: string, aspectRatio: string]
}>()

// Aspect ratio options
const aspectRatios = [
  { label: '1:1', ratio: 1, icon: 'square' },
  { label: '4:3', ratio: 4/3, icon: 'landscape' },
  { label: '3:4', ratio: 3/4, icon: 'portrait' },
  { label: '16:9', ratio: 16/9, icon: 'widescreen' },
  { label: '9:16', ratio: 9/16, icon: 'phone' },
]

const selectedRatio = ref(1) // Default 1:1
const cropperRef = ref()

const stencilProps = computed(() => ({
  aspectRatio: selectedRatio.value,
  handlers: {},
  movable: true,
  resizable: true,
}))

const defaultBoundaries = 'fit'

// Get current ratio label
const getCurrentLabel = () => {
  return aspectRatios.find(ar => ar.ratio === selectedRatio.value)?.label || '1:1'
}

// Icon components (inline SVGs for simplicity)
const getIcon = (type: string) => {
  // Return appropriate icon component based on type
  // Implementation: use inline SVG or heroicons
  return 'span' // Placeholder - implement actual icons
}

// Save handler
const handleSave = () => {
  const canvas = cropperRef.value?.getResult()?.canvas
  if (canvas) {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
    emit('save', dataUrl, getCurrentLabel())
  }
}
</script>

<style scoped>
.modal-overlay {
  @apply fixed inset-0 z-50 bg-black/80 backdrop-blur-sm;
  @apply flex items-center justify-center p-4;
}

.modal-content {
  @apply bg-gray-900 rounded-2xl w-full max-w-2xl max-h-[90vh];
  @apply flex flex-col overflow-hidden;
}

.modal-header {
  @apply flex items-center justify-between p-4 border-b border-gray-700;
}

.close-btn {
  @apply text-gray-400 hover:text-white transition-colors;
}

.aspect-selector {
  @apply flex gap-2 p-4 overflow-x-auto;
}

.aspect-btn {
  @apply flex flex-col items-center gap-1 px-4 py-2 rounded-lg;
  @apply bg-gray-800 text-gray-300 transition-all;
  @apply hover:bg-purple-900/50;
}

.aspect-btn.active {
  @apply bg-purple-600 text-white;
}

.cropper-container {
  @apply flex-1 min-h-[300px] p-4;
}

.cropper {
  @apply w-full h-full;
}

.modal-footer {
  @apply flex justify-end gap-3 p-4 border-t border-gray-700;
}

.btn-cancel {
  @apply px-6 py-2 rounded-lg text-gray-300;
  @apply hover:bg-gray-800 transition-colors;
}

.btn-save {
  @apply px-6 py-2 rounded-lg bg-purple-600 text-white;
  @apply hover:bg-purple-500 transition-colors;
}

/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
```

### 3. Add Grid Overlay Styling

```css
/* Add to main.css or component style */
:deep(.vue-advanced-cropper__stencil-grid) {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
}

:deep(.vue-advanced-cropper__stencil-grid-line) {
  background-color: rgba(255, 255, 255, 0.3);
}
```

### 4. Implement Icon Components

Create simple SVG icons for each aspect ratio:

```vue
<!-- Inline in component or separate file -->
<template>
  <!-- Square Icon -->
  <svg v-if="type === 'square'" ...>
    <rect x="4" y="4" width="16" height="16" rx="2" />
  </svg>

  <!-- Landscape Icon -->
  <svg v-if="type === 'landscape'" ...>
    <rect x="2" y="6" width="20" height="12" rx="2" />
  </svg>

  <!-- etc. -->
</template>
```

---

## Todo List

- [ ] Create `app/components/CropperModal.vue`
- [ ] Import vue-advanced-cropper with CSS
- [ ] Implement aspect ratio selector
- [ ] Create icon components/SVGs
- [ ] Add grid overlay styling
- [ ] Implement save handler with canvas export
- [ ] Add modal transitions
- [ ] Test aspect ratio switching
- [ ] Test crop area manipulation
- [ ] Test save output quality
- [ ] Verify `<ClientOnly>` SSR compatibility

---

## Success Criteria

1. Modal opens/closes with animation
2. All 5 aspect ratios selectable
3. Selected ratio highlighted purple
4. Crop area is draggable and resizable
5. Grid overlay visible (3x3)
6. Save exports correct aspect ratio
7. No SSR hydration errors

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| SSR hydration mismatch | Wrap in `<ClientOnly>` |
| Cropper not initializing | Check ref availability |
| Canvas CORS errors | Ensure same-origin images |
| Mobile touch issues | Test on actual devices |
| Memory leaks | Clean up on unmount |

---

## Security Considerations

- Image data stays client-side
- No external API calls
- Canvas output is same-origin only

---

## Unresolved Questions

1. **Output format:** JPEG vs PNG vs WebP - currently using JPEG 0.9 quality
2. **Max dimensions:** Should we resize output canvas for large images?
3. **Undo/redo:** Out of scope per YAGNI, but consider for future

---

## Next Steps

Proceed to [Phase 04: Gallery Component](./phase-04-gallery-component.md) after cropper modal works.
