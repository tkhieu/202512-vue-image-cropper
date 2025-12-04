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
              :class="['aspect-btn', { active: selectedRatioLabel === ar.label }]"
              @click="setRatio(ar.ratio, ar.label)"
            >
              <!-- Square Icon 1:1 -->
              <svg v-if="ar.icon === 'square'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke-width="2" />
              </svg>
              <!-- Landscape Icon 4:3 -->
              <svg v-else-if="ar.icon === 'landscape'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="6" width="20" height="12" rx="2" stroke-width="2" />
              </svg>
              <!-- Portrait Icon 3:4 -->
              <svg v-else-if="ar.icon === 'portrait'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="2" width="12" height="20" rx="2" stroke-width="2" />
              </svg>
              <!-- Widescreen Icon 16:9 -->
              <svg v-else-if="ar.icon === 'widescreen'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="1" y="7" width="22" height="10" rx="2" stroke-width="2" />
              </svg>
              <!-- Phone Icon 9:16 -->
              <svg v-else-if="ar.icon === 'phone'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="7" y="1" width="10" height="22" rx="2" stroke-width="2" />
                <circle cx="12" cy="20" r="1" fill="currentColor" />
              </svg>
              <!-- Free Icon (expand arrows) -->
              <svg v-else-if="ar.icon === 'free'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              <span class="text-sm">{{ ar.label }}</span>
            </button>
          </div>

          <!-- CropperJS Container -->
          <div class="cropper-container">
            <ClientOnly>
              <img
                ref="imageRef"
                :src="imageSrc"
                class="cropper-image"
                @load="initCropper"
                @error="handleImageError"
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
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css'

interface Props {
  isOpen: boolean
  imageSrc: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  save: [dataUrl: string, aspectRatio: string]
}>()

// Aspect ratio options (NaN = free mode for cropperjs)
const aspectRatios: { label: string; ratio: number; icon: string }[] = [
  { label: '1:1', ratio: 1, icon: 'square' },
  { label: '4:3', ratio: 4/3, icon: 'landscape' },
  { label: '3:4', ratio: 3/4, icon: 'portrait' },
  { label: '16:9', ratio: 16/9, icon: 'widescreen' },
  { label: '9:16', ratio: 9/16, icon: 'phone' },
  { label: '自由', ratio: NaN, icon: 'free' },
]

const imageRef = ref<HTMLImageElement | null>(null)
const cropper = ref<Cropper | null>(null)
const selectedRatioLabel = ref('1:1')

// Initialize CropperJS instance
const initCropper = () => {
  if (!imageRef.value) return

  // Destroy existing instance
  if (cropper.value) {
    cropper.value.destroy()
    cropper.value = null
  }

  cropper.value = new Cropper(imageRef.value, {
    aspectRatio: 1,
    viewMode: 1,
    guides: true,
    center: true,
    highlight: true,
    background: true,
    autoCropArea: 0.8,
    responsive: true,
  })
}

// Set aspect ratio
const setRatio = (ratio: number, label: string) => {
  selectedRatioLabel.value = label
  cropper.value?.setAspectRatio(ratio)
}

// Handle image load error
const handleImageError = () => {
  console.error('Failed to load image')
  emit('close')
}

// Save handler with error handling
const handleSave = () => {
  if (!cropper.value) return

  try {
    const canvas = cropper.value.getCroppedCanvas({
      imageSmoothingQuality: 'high',
    })
    if (!canvas) {
      console.error('Failed to get cropped canvas')
      return
    }
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
    emit('save', dataUrl, selectedRatioLabel.value)
  } catch (error) {
    console.error('Failed to save cropped image:', error)
  }
}

// Cleanup on modal close
watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    if (cropper.value) {
      cropper.value.destroy()
      cropper.value = null
    }
  } else {
    selectedRatioLabel.value = '1:1'
  }
})

// Cleanup on unmount
onUnmounted(() => {
  if (cropper.value) {
    cropper.value.destroy()
    cropper.value = null
  }
})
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
  @apply flex gap-2 p-4 overflow-x-auto justify-center;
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
  @apply flex-1 min-h-[300px] p-4 bg-gray-950;
  @apply flex items-center justify-center;
}

.cropper-image {
  @apply max-w-full max-h-[50vh];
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

/* CropperJS styling to match purple theme */
:deep(.cropper-view-box) {
  @apply border-2 border-white/50 outline-none;
}

:deep(.cropper-point) {
  @apply bg-white border-2 border-purple-500;
}

:deep(.cropper-line) {
  @apply bg-purple-500/50;
}
</style>
