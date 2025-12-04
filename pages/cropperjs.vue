<template>
  <div class="min-h-screen p-4 md:p-8">
    <!-- Header -->
    <header class="text-center mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">画像クロッパー (CropperJS)</h1>
      <p class="text-purple-200">画像をアップロードして、お好みの画角にクロップ</p>
      <p class="text-purple-300 text-sm mt-2">
        <NuxtLink to="/" class="underline hover:text-white">← vue-advanced-cropper 版へ</NuxtLink>
      </p>
    </header>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto space-y-8">
      <!-- ImageUploader -->
      <ImageUploader @file-selected="onFileSelected" />

      <!-- ImageGallery -->
      <ImageGallery />
    </main>

    <!-- CropperModalCropperJs -->
    <CropperModalCropperJs
      :is-open="isCropperOpen"
      :image-src="selectedImage?.dataUrl || ''"
      @close="closeCropper"
      @save="onCropSave"
    />
  </div>
</template>

<script setup lang="ts">
// Use composable for cropped images persistence
const { addImage } = useCroppedImages()

// State for selected image
const selectedImage = ref<{ file: File; dataUrl: string } | null>(null)
const isCropperOpen = ref(false)

const onFileSelected = (file: File, dataUrl: string) => {
  selectedImage.value = { file, dataUrl }
  isCropperOpen.value = true
}

const closeCropper = () => {
  isCropperOpen.value = false
}

const onCropSave = (dataUrl: string, aspectRatio: string) => {
  // Add cropped image via composable (auto-saves to localStorage)
  addImage(dataUrl, aspectRatio)

  // Close modal
  isCropperOpen.value = false
  selectedImage.value = null
}
</script>
