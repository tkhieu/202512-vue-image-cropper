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

    <!-- CropperModal placeholder (Phase 03) -->
  </div>
</template>

<script setup lang="ts">
// State for selected image (will be used in Phase 03 for CropperModal)
const selectedImage = ref<{ file: File; dataUrl: string } | null>(null)

const onFileSelected = (file: File, dataUrl: string) => {
  selectedImage.value = { file, dataUrl }
  // TODO: Open CropperModal in Phase 03
  console.log('Image selected:', file.name, 'Size:', Math.round(file.size / 1024), 'KB')
}
</script>
