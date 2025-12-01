<template>
  <div class="min-h-screen p-4 md:p-8">
    <!-- Header -->
    <header class="text-center mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">画像クロッパー</h1>
      <p class="text-purple-200">画像をアップロードして、お好みの画角にクロップ</p>
    </header>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto space-y-8">
      <!-- ImageUploader -->
      <ImageUploader @file-selected="onFileSelected" />

      <!-- ImageGallery placeholder -->
      <div class="text-center text-purple-200 py-8">
        ImageGallery component (Phase 04)
      </div>
    </main>

    <!-- CropperModal -->
    <CropperModal
      :is-open="isCropperOpen"
      :image-src="selectedImage?.dataUrl || ''"
      @close="closeCropper"
      @save="onCropSave"
    />
  </div>
</template>

<script setup lang="ts">
// State for selected image
const selectedImage = ref<{ file: File; dataUrl: string } | null>(null)
const isCropperOpen = ref(false)

// Cropped images storage (will be used in Phase 04)
const croppedImages = ref<Array<{ dataUrl: string; aspectRatio: string; timestamp: number }>>([])

const onFileSelected = (file: File, dataUrl: string) => {
  selectedImage.value = { file, dataUrl }
  isCropperOpen.value = true
}

const closeCropper = () => {
  isCropperOpen.value = false
}

const onCropSave = (dataUrl: string, aspectRatio: string) => {
  // Add cropped image to list
  croppedImages.value.unshift({
    dataUrl,
    aspectRatio,
    timestamp: Date.now()
  })

  // Close modal
  isCropperOpen.value = false
  selectedImage.value = null
}
</script>
