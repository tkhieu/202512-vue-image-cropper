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
