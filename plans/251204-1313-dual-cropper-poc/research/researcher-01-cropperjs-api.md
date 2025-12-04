# CropperJS for Vue 3 Integration Research

**Date:** 2025-12-04 | **Status:** Completed

---

## Executive Summary

CropperJS is a mature, production-ready image cropper library (13.7k GitHub stars). Version 2.0 uses modern modular architecture with custom elements; v1.x uses class-based API. Both can integrate with Vue 3 Composition API. **Recommended: Use v1.x for immediate stability; evaluate v2.0 for future-proofing.**

---

## 1. CropperJS Architecture

### v1.x (Current Stable)
- Class-based: `new Cropper(imageElement, options)`
- Single instance per image
- Well-established API, extensive examples
- ~2.5k forks, 75 releases

### v2.0 (Emerging)
- Modular custom elements: `<cropper-canvas>`, `<cropper-selection>`, `<cropper-grid>`
- Supports multiple selections
- 12+ packages for on-demand imports
- TypeScript-first, modern browser only (Edge 79+, Chrome 54+)

---

## 2. Core API Methods (v1.x)

| Method | Purpose | Returns |
|--------|---------|---------|
| `getCroppedCanvas([options])` | Get canvas with cropped image | Canvas element |
| `getCanvasData()` | Get wrapper (canvas) position/size | Object {left, top, width, height} |
| `setCanvasData(data)` | Set wrapper position/size | Cropper instance |
| `setAspectRatio(ratio)` | Change crop box aspect ratio | Cropper instance |
| `getData()` | Get crop box coordinates | Object {x, y, width, height, rotate, scaleX, scaleY} |
| `setData(data)` | Set crop box coordinates | Cropper instance |
| `destroy()` | Destroy cropper instance | void |

### Getting Output

```javascript
// Base64 string
const dataUrl = cropper.getCroppedCanvas().toDataURL('image/jpeg');

// Blob (async)
cropper.getCroppedCanvas().toBlob(blob => {
  // upload or process blob
}, 'image/png');

// Canvas options
cropper.getCroppedCanvas({
  width: 160,
  height: 90,
  fillColor: '#fff',
  imageSmoothingEnabled: true,
  imageSmoothingQuality: 'high'
});
```

---

## 3. Configuration Options

```javascript
const cropper = new Cropper(image, {
  // Aspect ratio
  aspectRatio: 16 / 9,        // Fixed ratio
  initialAspectRatio: 4 / 3,  // Starting ratio (NaN = free)

  // UI Elements
  modal: true,        // Black background behind crop box
  guides: true,       // Dashed guide lines (includes 3x3 grid)
  center: true,       // Center indicator
  highlight: true,    // White highlight
  background: true,   // Grid background

  // Behavior
  autoCropArea: 0.8,  // % of container to pre-fill
  responsive: true,   // Resize on window resize
  restore: true,      // Restore to original after reset

  // Events
  crop: (e) => {
    console.log(e.detail); // {x, y, width, height, rotate, scaleX, scaleY}
  },
  cropend: (e) => { /* fires on crop complete */ },
  cropmove: (e) => { /* fires while dragging */ }
});
```

---

## 4. Vue 3 Composition API Integration Pattern

```typescript
// useCropper.ts
import { ref, onMounted, onUnmounted } from 'vue';
import Cropper from 'cropperjs';

export function useCropper() {
  const imageRef = ref<HTMLImageElement>();
  const cropper = ref<Cropper | null>(null);

  onMounted(() => {
    if (imageRef.value) {
      cropper.value = new Cropper(imageRef.value, {
        aspectRatio: 16 / 9,
        guides: true,
        autoCropArea: 0.8,
        crop: handleCrop
      });
    }
  });

  onUnmounted(() => {
    if (cropper.value) {
      cropper.value.destroy();
      cropper.value = null;
    }
  });

  const handleCrop = (e: any) => {
    console.log(e.detail);
  };

  const setAspectRatio = (ratio: number) => {
    cropper.value?.setAspectRatio(ratio);
  };

  const getCroppedImage = async (type = 'image/jpeg'): Promise<string> => {
    return cropper.value?.getCroppedCanvas().toDataURL(type) || '';
  };

  const getCroppedBlob = (): Promise<Blob | null> => {
    return new Promise((resolve) => {
      cropper.value?.getCroppedCanvas().toBlob(resolve, 'image/jpeg');
    });
  };

  return {
    imageRef,
    setAspectRatio,
    getCroppedImage,
    getCroppedBlob
  };
}
```

```vue
<!-- CropperComponent.vue -->
<template>
  <div>
    <img ref="imageRef" src="image.jpg" />
    <button @click="() => setAspectRatio(1)">Square</button>
    <button @click="() => setAspectRatio(16/9)">16:9</button>
    <button @click="downloadCropped">Download</button>
  </div>
</template>

<script setup lang="ts">
import { useCropper } from '@/composables/useCropper';

const { imageRef, setAspectRatio, getCroppedBlob } = useCropper();

const downloadCropped = async () => {
  const blob = await getCroppedBlob();
  if (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cropped.jpg';
    a.click();
  }
};
</script>
```

---

## 5. Grid & Guides Configuration

**3x3 Grid Display:** Built into `guides: true` option (cannot customize grid lines).

Alternative: Use custom CSS overlay for custom grid design.

---

## 6. CropperJS vs vue-advanced-cropper

| Aspect | CropperJS | vue-advanced-cropper |
|--------|-----------|----------------------|
| **Type** | Vanilla JS lib + Vue wrapper | Vue-first library |
| **Learning Curve** | Moderate (standalone lib) | Steep (custom API) |
| **Customization** | Limited UI (CSS/SVG overlay needed) | Extensive (slots, events) |
| **Aspect Ratio** | `setAspectRatio()` at any time | `minAspectRatio`, `maxAspectRatio` |
| **Mobile** | Good touch support | Excellent (designed for mobile) |
| **Bundle Size** | ~10KB gzip | ~25KB gzip |
| **Use Case** | Quick integration, stable API | Complex workflows, custom designs |
| **Weekly Downloads** | 62.5K | 171K |

**Current Project:** Using vue-advanced-cropper v2 (good choice for custom UI; CropperJS lighter if UI simplification needed).

---

## 7. Key Limitations & Workarounds

| Issue | Solution |
|-------|----------|
| Multiple croppers same page | Use unique IDs, separate composables, cleanup carefully |
| Aspect ratio in modal | Initialize cropper AFTER modal.show(), not before |
| Getting aspect ratio | No getter: track in state or use `getData()` |
| v2.0 browser support | Requires modern browsers (no IE11, limited Safari) |
| Grid customization | CropperJS: guides are fixed; use SVG overlay for custom |

---

## 8. Recommended Implementation Path

1. **Keep vue-advanced-cropper** (current) for main cropper with custom UI
2. **Add CropperJS** if quick, minimal cropper needed elsewhere (e.g., avatar crop)
3. **Shared pattern:** Use composables pattern shown above
4. **Version pins:** Lock to v1.5.13+ (v2.0 still stabilizing)

---

## References

- [CropperJS GitHub](https://github.com/fengyuanchen/cropperjs)
- [CropperJS v2 API](https://fengyuanchen.github.io/cropperjs/v2/api/)
- [CropperJS v2 Guide](https://fengyuanchen.github.io/cropperjs/v2/guide.html)
- [React CropperJS Integration Example](https://dev.to/imerljak/building-a-modern-image-cropper-in-react-with-cropperjs-2x-43b1)
- [vue-advanced-cropper Comparison](https://npm-compare.com/vue-advanced-cropper,vue-cropperjs)
- [Vue 3 Integration Patterns](https://github.com/marco-quintella/vue3-cropperjs)
- [npm: cropperjs](https://www.npmjs.com/package/cropperjs)

---

**Status:** Ready for implementation. No unresolved questions.
