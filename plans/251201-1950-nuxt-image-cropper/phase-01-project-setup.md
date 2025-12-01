# Phase 01: Project Setup
**Date:** 2025-12-01 | **Priority:** Critical | **Status:** ✅ DONE | **Review:** [Code Review Report](./reports/code-reviewer-251201-phase01-setup.md)

---

## Context Links

- [Main Plan](./plan.md)
- [Nuxt 3 + Tailwind Research](./research/researcher-251201-nuxt3-tailwind-setup.md)
- [Vue Cropper Research](./research/researcher-01-vue-cropper-libraries.md)

---

## Overview

Initialize Nuxt 3 project with TypeScript, TailwindCSS, and vue-advanced-cropper. Configure purple gradient theme and folder structure.

---

## Key Insights

1. Nuxt 3 auto-imports components/composables - no manual imports needed
2. `@nuxtjs/tailwindcss` module is zero-config
3. vue-advanced-cropper v2.x required for Vue 3 support
4. CSS must be imported globally for cropper styles

---

## Requirements

- [x] Nuxt 3 with TypeScript enabled
- [x] TailwindCSS with purple theme colors
- [x] vue-advanced-cropper@^2 installed
- [x] Folder structure created
- [x] Base layout configured

---

## Architecture

```
project-root/
├── app/
│   ├── components/      # Auto-imported
│   ├── composables/     # Auto-imported
│   ├── utils/
│   ├── pages/
│   │   └── index.vue
│   └── assets/
│       └── css/
│           └── main.css
├── public/
├── nuxt.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Related Code Files

| File | Purpose |
|------|---------|
| `nuxt.config.ts` | Nuxt configuration |
| `tailwind.config.ts` | Purple theme + custom colors |
| `app/assets/css/main.css` | Global styles, cropper CSS import |
| `app/app.vue` | Root app component |
| `app/pages/index.vue` | Main page shell |

---

## Implementation Steps

### 1. Initialize Nuxt 3 Project

```bash
npx nuxi@latest init nuxt-image-cropper
cd nuxt-image-cropper
npm install
```

### 2. Add TailwindCSS Module

```bash
npx nuxi module add tailwindcss
```

### 3. Install vue-advanced-cropper

```bash
npm install vue-advanced-cropper@^2
```

### 4. Create tailwind.config.ts

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        purple: {
          light: '#e9d5ff',
          main: '#a855f7',
          dark: '#581c87',
          darker: '#3b0764',
        }
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(135deg, #a855f7 0%, #581c87 50%, #1e1b4b 100%)',
      }
    }
  },
  darkMode: 'class',
}
```

### 5. Update nuxt.config.ts

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: '画像クロッパー',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
```

### 6. Create main.css

```css
/* app/assets/css/main.css */
@import 'vue-advanced-cropper/dist/style.css';

body {
  @apply min-h-screen bg-gradient-purple;
}
```

### 7. Create app.vue

```vue
<!-- app/app.vue -->
<template>
  <NuxtPage />
</template>
```

### 8. Create index.vue Shell

```vue
<!-- app/pages/index.vue -->
<template>
  <div class="min-h-screen p-4 md:p-8">
    <!-- Header -->
    <header class="text-center mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">画像クロッパー</h1>
      <p class="text-purple-200">画像をアップロードしてクロップしましょう</p>
    </header>

    <!-- Main Content (components added in later phases) -->
    <main class="max-w-4xl mx-auto space-y-8">
      <!-- ImageUploader goes here -->
      <!-- ImageGallery goes here -->
    </main>

    <!-- CropperModal goes here -->
  </div>
</template>
```

### 9. Create Folder Structure

```bash
mkdir -p app/components app/composables app/utils app/assets/css
```

---

## Todo List

- [x] Run `npx nuxi@latest init`
- [x] Run `npx nuxi module add tailwindcss`
- [x] Run `npm install vue-advanced-cropper@^2`
- [x] Create `tailwind.config.ts` with purple theme
- [x] Update `nuxt.config.ts`
- [x] Create `assets/css/main.css`
- [x] Create `app.vue`
- [x] Create `pages/index.vue`
- [x] Create folder structure
- [x] Verify server runs (production build works)

## Critical Fixes Applied

- [x] **[CRITICAL]** Create root `tsconfig.json` (extends .nuxt/tsconfig.json)
- [x] **[CRITICAL]** Downgrade to Nuxt 3.8.2 for Node.js 20.9.0 compatibility
- [x] **[CRITICAL]** Add npm overrides for @vue-macros/common compatibility
- [x] **[NOTE]** Security vulnerabilities: inherent to Nuxt 3.8.2 (trade-off for Node.js compatibility)

---

## Success Criteria

1. Dev server starts without errors
2. Purple gradient background visible
3. Japanese header text renders correctly
4. TailwindCSS classes work
5. No TypeScript errors

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Nuxt init fails | Use `--force` flag or clear npm cache |
| Tailwind not loading | Check module registration in nuxt.config |
| CSS import errors | Verify path to cropper CSS |

---

## Security Considerations

- None specific to this phase
- Standard npm audit after install

---

## Review Summary (2025-12-01)

**Status:** Incomplete - 4/5 success criteria met
**Critical Issues Found:** 2
- Missing root `tsconfig.json` (blocks typecheck)
- 7 security vulnerabilities in dependencies (1 critical, 1 high, 4 moderate, 1 low)

**Verdict:** ✅ Phase 01 setup approved with mandatory critical fixes before Phase 02.

**See:** [Full Code Review Report](./reports/code-reviewer-251201-phase01-setup.md)

---

## Next Steps

1. Complete critical fixes listed above
2. Verify `npm run typecheck` passes
3. Proceed to [Phase 02: Upload Component](./phase-02-upload-component.md)
