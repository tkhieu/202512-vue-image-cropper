<template>
  <section v-if="images.length > 0" class="gallery-section">
    <!-- Header with aria-live for accessibility -->
    <h2 class="gallery-header" aria-live="polite">
      保存済み画像 ({{ images.length }}枚)
    </h2>

    <!-- Storage error message -->
    <div v-if="storageError" class="error-msg" role="alert">
      {{ storageError }}
    </div>

    <!-- Grid -->
    <div class="gallery-grid">
      <div
        v-for="image in images"
        :key="image.id"
        class="relative group"
      >
        <!-- Thumbnail -->
        <div class="thumbnail-wrapper">
          <img
            :src="image.dataUrl"
            :alt="`Cropped image ${image.aspectRatio}`"
            class="thumbnail-img"
            loading="lazy"
          />

          <!-- Aspect Ratio Badge -->
          <span class="ratio-badge">{{ image.aspectRatio }}</span>

          <!-- Delete Button -->
          <button
            @click="handleDelete(image.id)"
            class="absolute top-2 right-2 p-1.5 rounded-lg bg-red-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
            title="削除"
            aria-label="画像を削除"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>

          <!-- Download Button -->
          <a
            :href="image.dataUrl"
            :download="`cropped-${image.aspectRatio}-${image.id}.jpg`"
            class="absolute bottom-2 right-2 p-1.5 rounded-lg bg-purple-600/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-purple-500"
            title="ダウンロード"
            aria-label="画像をダウンロード"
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
const { images, removeImage, loadFromStorage, storageError } = useCroppedImages()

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

.error-msg {
  @apply mb-4 p-3 rounded-lg bg-red-900/50 text-red-200 text-sm;
}
</style>
