# Vue 3/Nuxt 3 Image Cropper Libraries Research
**Date:** 2025-12-01 | **Research ID:** researcher-01-vue-cropper-libraries

## Executive Summary
For Nuxt 3 projects, **vue-advanced-cropper v2.x** is the recommended choice. It's well-maintained, Vue 3 native, TypeScript-ready, and highly customizable. Alternative: **vue-picture-cropper** for simpler use cases.

---

## Library Comparison Table

| Criteria | vue-advanced-cropper | vue-picture-cropper | vue-cropperjs | vue3-cropperjs |
|----------|---------------------|-------------------|---------------|----------------|
| **Vue 3 Support** | ✅ v2.x (vue-next branch) | ✅ Vue 3+ only | ❌ Not maintained | ⚠️ Community fork |
| **Nuxt 3 Ready** | ✅ Wrap in `<ClientOnly>` | ✅ Wrap in `<ClientOnly>` | ❌ | ⚠️ Manual integration |
| **TypeScript** | ✅ Full definitions | ✅ Full definitions | ⚠️ Partial | ⚠️ Partial |
| **Aspect Ratio Presets** | ✅ Built-in | ✅ Supported | ✅ Yes | ✅ Yes |
| **Custom Grid/Overlay** | ✅ Extensive | ✅ Basic | ✅ Yes | ✅ Yes |
| **Canvas Output** | ✅ Coordinates & canvas | ✅ Canvas data | ✅ Yes | ✅ Yes |
| **Bundle Size** | ~25kb gzip | ~8kb gzip | ~16kb gzip | ~16kb gzip |
| **Last Updated** | 2024-2025 | 2024 | ❌ 3+ years ago | ⚠️ Intermittent |
| **GitHub Stars** | 1.5k+ | 600+ | 500+ (unmaintained) | 200+ |
| **Learning Curve** | Medium-High | Low | Low | Low |

---

## Recommended Choice: vue-advanced-cropper

### Why?
1. **Best maintained** - Active development, latest Vue 3 patterns
2. **Feature-rich** - Aspect ratios, zoom, rotate, mobile support, custom styling
3. **TypeScript native** - Full type definitions included
4. **Nuxt 3 compatible** - Works with `<ClientOnly>` wrapper
5. **Production-proven** - Large community, proven in enterprise projects

### Basic Usage (Nuxt 3)

```vue
<template>
  <ClientOnly>
    <Cropper
      ref="cropper"
      :src="imageSrc"
      :stencil-props="stencilProps"
      @change="onChange"
    />
    <button @click="getCroppedCanvas">Get Cropped Image</button>
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

const imageSrc = ref<string>('')
const cropper = ref()

const stencilProps = {
  aspectRatio: 16 / 9, // Preset aspect ratio
  minAspectRatio: 1,
  maxAspectRatio: 3,
}

const onChange = () => {
  console.log('Crop area changed')
}

const getCroppedCanvas = async () => {
  const canvas = cropper.value?.getCanvas()
  // Use canvas for download/upload
  canvas?.toBlob(blob => console.log(blob))
}
</script>

<style scoped>
:deep(.cropper) {
  width: 100%;
  height: 500px;
}
</style>
```

### Installation
```bash
npm install vue-advanced-cropper@^2
# or
yarn add vue-advanced-cropper@^2
```

---

## Alternative: vue-picture-cropper

**Use case:** Simple, lightweight cropper with zero customization needs
- Bundle size: 8kb gzip (smallest)
- Vue 3+ only, minimal learning curve
- Built-in TypeScript definitions
- Canvas export ready
- Limited to basic crop operations

---

## Gotchas & Limitations

### vue-advanced-cropper
- **Nuxt 3 SSR:** Must wrap in `<ClientOnly>` (uses browser APIs)
- **Mobile issues:** Some reported drag/resize issues on first load if not properly initialized
- **Styling conflicts:** Deep CSS selectors needed to override grid/overlay styles
- **Aspect ratio binding:** Must update `stencilProps` reactively or use ref

### General (All libraries)
- Canvas operations are browser-only (no Node.js support)
- Image CORS restrictions apply
- Mobile touch events need device testing
- Bundle size impacts on large projects

---

## Setup Checklist for Nuxt 3

- [ ] Install `npm install vue-advanced-cropper@^2`
- [ ] Import CSS in app component: `import 'vue-advanced-cropper/dist/style.css'`
- [ ] Wrap component in `<ClientOnly>`
- [ ] Handle image upload/preview separately
- [ ] Test on mobile devices
- [ ] Implement canvas-to-blob conversion for upload
- [ ] Add error handling for CORS issues

---

## Unresolved Questions

1. **Pintura comparison:** Premium library "Pintura" mentioned in search results - pricing/licensing trade-offs not evaluated
2. **Performance:** Cropping performance with 4K+ images - needs testing
3. **Nuxt SSR caching:** Optimal caching strategy for cropped images in production
4. **Bundle splitting:** Can cropper CSS be lazy-loaded/code-split in Nuxt?
