# Nuxt 3 + TailwindCSS Setup Research
**Date:** 2025-12-01 | **Topic:** Image Cropper Project Foundation

---

## 1. Nuxt 3 Project Initialization

### Setup Commands
```bash
# Initialize new Nuxt 3 project with TypeScript
npx nuxi@latest init my-app
cd my-app
npm install
```

### Project Structure (Auto-Generated)
```
.
├── app/
│   ├── components/          # Auto-imported Vue components
│   ├── composables/         # Reusable logic (auto-imported)
│   ├── utils/               # Helper functions
│   ├── pages/               # File-based routing
│   ├── layouts/             # Page wrappers
│   ├── middleware/          # Route guards
│   ├── plugins/             # Init plugins
│   └── assets/              # Processed static files
├── server/                  # Nitro backend (optional)
├── public/                  # Unprocessed static files
├── nuxt.config.ts          # Main config
└── tsconfig.json           # TypeScript config
```

**Note:** TypeScript is enabled by default in modern Nuxt 3.

---

## 2. TailwindCSS Integration

### Installation
```bash
# Auto-adds @nuxtjs/tailwindcss module
npx nuxi module add tailwindcss
```

### nuxt.config.ts Configuration
```typescript
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: {
    exposeConfig: true,
    viewer: true,  // Enables Tailwind DevTools
  }
})
```

### Features Included
- ✅ Zero-config TailwindCSS (works immediately)
- ✅ PostCSS nesting for modern CSS
- ✅ Config viewer in DevTools
- ✅ Tree-shaking for referenced config imports
- ✅ Other modules can extend via hooks

---

## 3. Purple Gradient Theme Configuration

### tailwind.config.ts
```typescript
export default {
  theme: {
    extend: {
      colors: {
        'purple-light': '#e9d5ff',
        'purple-main': '#a855f7',
        'purple-dark': '#581c87',
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(to right, #e9d5ff, #581c87)',
        'gradient-purple-dark': 'linear-gradient(to right, #7c3aed, #312e81)',
      }
    }
  },
  darkMode: 'class',  // Enable dark mode support
}
```

### app.css (Optional Theme Variables)
```css
@import "tailwindcss";

@theme {
  --color-purple-light: #e9d5ff;
  --color-purple-main: #a855f7;
  --color-purple-dark: #581c87;
}
```

### Usage in Components
```vue
<!-- Light mode -->
<div class="bg-gradient-purple">Light gradient</div>

<!-- Dark mode (auto-switches with tailwind darkMode: 'class') -->
<div class="dark:bg-gradient-purple-dark">Dark gradient</div>
```

---

## 4. State Management: useState vs Pinia

### useState (Composables)
**Use for:** Component-level or simple shared state
- Built-in Nuxt 3 composable
- Auto-imported, zero setup
- SSR-safe by default
- Lightweight for simple state

```typescript
// composables/useCroppedImages.ts
export const useCroppedImages = () => {
  const images = useState<string[]>('croppedImages', () => [])
  const addImage = (data: string) => images.value.push(data)
  return { images, addImage }
}
```

### Pinia
**Use for:** Complex state, multiple stores, time-travel debugging
- Dedicated state management library
- Better DevTools integration
- Scalable for large apps
- Type-safe store pattern

```typescript
// stores/cropper.ts (Pinia)
export const useCropperStore = defineStore('cropper', () => {
  const images = ref<string[]>([])
  const addImage = (data: string) => images.value.push(data)
  return { images, addImage }
})
```

### Recommendation for Image Cropper
**Use useState for:**
- Cropped images gallery (if persisted to localStorage)
- Modal state (open/closed)
- Current crop preview

**Use Pinia if:**
- App grows to 5+ interconnected features
- Need time-travel debugging
- Complex undo/redo system

---

## 5. Component Organization for Image Cropper

### Folder Structure
```
app/
├── components/
│   ├── ImageUploader.vue        # File input + preview
│   ├── CropperModal.vue         # Modal with crop tool
│   └── ImageGallery.vue         # Display cropped images
├── composables/
│   ├── useImageCropper.ts       # Image processing logic
│   ├── useCroppedImages.ts      # State management
│   └── useImageFile.ts          # File handling
├── utils/
│   ├── imageValidation.ts       # Format/size checks
│   └── canvasHelpers.ts         # Canvas operations
├── pages/
│   └── index.vue                # Main page
├── public/
│   └── sample-images/           # Test images
└── assets/
    └── styles/
        └── global.css           # Global styles
```

### Persistence Strategy
- **localStorage:** For small galleries (<5MB)
- **IndexedDB:** For larger image collections (100+ images)
- **Recommendation:** Start with localStorage, migrate to IndexedDB if needed

```typescript
// composables/useImagePersistence.ts
export const useImagePersistence = () => {
  const saveToLocalStorage = (key: string, data: string[]) => {
    localStorage.setItem(key, JSON.stringify(data))
  }

  const loadFromLocalStorage = (key: string) => {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  }

  return { saveToLocalStorage, loadFromLocalStorage }
}
```

---

## 6. Quick Setup Checklist

- [ ] `npx nuxi@latest init` + `npm install`
- [ ] `npx nuxi module add tailwindcss`
- [ ] Configure `tailwind.config.ts` with purple theme
- [ ] Create folder structure: `components/`, `composables/`, `utils/`
- [ ] Create `useCroppedImages` composable (useState)
- [ ] Create `ImageUploader`, `CropperModal`, `ImageGallery` components
- [ ] Implement localStorage persistence in composable
- [ ] Add dark mode support (tailwind darkMode: 'class')

---

## Unresolved Questions

1. **Image Compression:** What's preferred format for storing cropped images (WebP, JPEG, PNG)?
2. **Undo/Redo:** Required feature or out of scope?
3. **Server-side Upload:** Will cropped images upload to backend or stay client-side?
4. **Canvas Library:** Use native Canvas API or third-party library (e.g., sharp, Konva)?
5. **Mobile Support:** Responsive design required for touch-based cropping?

---

## Key Takeaways

✅ **Nuxt 3 auto-generates clean structure** - no manual setup needed
✅ **@nuxtjs/tailwindcss is zero-config** - works immediately after module add
✅ **useState is ideal starting point** - upgrade to Pinia only if needed
✅ **localStorage works for most cases** - switch to IndexedDB if gallery exceeds 5MB
✅ **Dark mode support is built-in** - just set `darkMode: 'class'` in config
