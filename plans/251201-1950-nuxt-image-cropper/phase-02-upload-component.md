# Phase 02: Upload Component
**Date:** 2025-12-01 | **Priority:** High | **Status:** Pending

---

## Context Links

- [Main Plan](./plan.md)
- [Phase 01: Project Setup](./phase-01-project-setup.md)
- [Phase 03: Cropper Modal](./phase-03-cropper-modal.md)

---

## Overview

Create ImageUploader component with dashed border upload zone, click-to-upload, drag-and-drop support, and Japanese empty state messaging.

---

## Key Insights

1. Use native File API - no external library needed
2. Accept only image types: JPEG, PNG, WebP, GIF
3. Emit file to parent for modal handling
4. Show loading state during file read

---

## Requirements

- [x] Click to open file picker
- [x] Drag-and-drop file upload
- [x] Visual feedback on drag over
- [x] File type validation (images only)
- [x] File size limit (10MB recommended)
- [x] Empty state with icon + Japanese text
- [x] Dashed purple border styling

---

## Architecture

```
ImageUploader.vue
├── Template
│   ├── Drop zone container
│   ├── Hidden file input
│   ├── Icon placeholder
│   └── Japanese text
├── Script
│   ├── File handling logic
│   ├── Drag events
│   └── Validation
└── Emits
    └── @file-selected(file: File)
```

---

## Related Code Files

| File | Purpose |
|------|---------|
| `app/components/ImageUploader.vue` | Main upload component |
| `app/composables/useImageFile.ts` | File handling composable |
| `app/utils/imageHelpers.ts` | Validation utilities |

---

## Implementation Steps

### 1. Create useImageFile Composable

```typescript
// app/composables/useImageFile.ts
export const useImageFile = () => {
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  const MAX_SIZE = 10 * 1024 * 1024 // 10MB

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { valid: false, error: '対応していない形式です。JPEG, PNG, WebP, GIFのみ対応しています。' }
    }
    if (file.size > MAX_SIZE) {
      return { valid: false, error: 'ファイルサイズが大きすぎます。10MB以下にしてください。' }
    }
    return { valid: true }
  }

  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'))
      reader.readAsDataURL(file)
    })
  }

  return { validateFile, readFileAsDataURL, ALLOWED_TYPES, MAX_SIZE }
}
```

### 2. Create ImageUploader Component

```vue
<!-- app/components/ImageUploader.vue -->
<template>
  <div
    class="upload-zone"
    :class="{ 'drag-over': isDragging }"
    @click="triggerFileInput"
    @dragover.prevent="onDragOver"
    @dragleave.prevent="onDragLeave"
    @drop.prevent="onDrop"
  >
    <input
      ref="fileInput"
      type="file"
      :accept="ALLOWED_TYPES.join(',')"
      class="hidden"
      @change="onFileChange"
    />

    <!-- Empty State -->
    <div class="flex flex-col items-center gap-4">
      <div class="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center">
        <svg class="w-8 h-8 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div class="text-center">
        <p class="text-white font-medium">クリックまたはドラッグ&ドロップ</p>
        <p class="text-purple-300 text-sm mt-1">JPEG, PNG, WebP, GIF (最大10MB)</p>
      </div>
    </div>

    <!-- Error Message -->
    <p v-if="error" class="text-red-400 text-sm mt-4">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  fileSelected: [file: File, dataUrl: string]
}>()

const { validateFile, readFileAsDataURL, ALLOWED_TYPES } = useImageFile()

const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const error = ref('')

const triggerFileInput = () => {
  fileInput.value?.click()
}

const processFile = async (file: File) => {
  error.value = ''
  const validation = validateFile(file)

  if (!validation.valid) {
    error.value = validation.error || ''
    return
  }

  try {
    const dataUrl = await readFileAsDataURL(file)
    emit('fileSelected', file, dataUrl)
  } catch (e) {
    error.value = 'ファイルの読み込みに失敗しました'
  }
}

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) processFile(file)
  target.value = '' // Reset for same file selection
}

const onDragOver = () => {
  isDragging.value = true
}

const onDragLeave = () => {
  isDragging.value = false
}

const onDrop = (event: DragEvent) => {
  isDragging.value = false
  const file = event.dataTransfer?.files[0]
  if (file) processFile(file)
}
</script>

<style scoped>
.upload-zone {
  @apply border-2 border-dashed border-purple-400/50 rounded-2xl p-12;
  @apply bg-purple-900/20 backdrop-blur-sm;
  @apply cursor-pointer transition-all duration-200;
  @apply hover:border-purple-400 hover:bg-purple-900/30;
}

.upload-zone.drag-over {
  @apply border-purple-300 bg-purple-900/40 scale-[1.02];
}
</style>
```

---

## Todo List

- [ ] Create `app/composables/useImageFile.ts`
- [ ] Create `app/components/ImageUploader.vue`
- [ ] Add component to `app/pages/index.vue`
- [ ] Test click upload
- [ ] Test drag-and-drop
- [ ] Test file validation (wrong type)
- [ ] Test file validation (oversized)
- [ ] Verify Japanese text displays correctly

---

## Success Criteria

1. Click triggers file picker
2. Drag-over shows visual feedback
3. Drop processes file
4. Invalid files show error message
5. Valid files emit event with dataUrl
6. Styling matches purple theme

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| FileReader fails | Add try-catch, show user error |
| Large files freeze UI | Consider web worker for large files |
| Touch devices | Test on mobile Safari/Chrome |

---

## Security Considerations

- File type validation prevents non-image uploads
- Size limit prevents memory exhaustion
- DataURL stored client-side only (no server upload)

---

## Next Steps

Proceed to [Phase 03: Cropper Modal](./phase-03-cropper-modal.md) after upload component works.
