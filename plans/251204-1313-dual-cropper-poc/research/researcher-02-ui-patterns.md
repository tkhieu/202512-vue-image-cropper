# Research Report: UI Patterns for Library Selection in POC Comparison Apps

**Date:** 2025-12-04
**Topic:** Toggle/Switch UI patterns for dual-library comparison in Vue 3/Nuxt 3 POC
**Context:** Comparing vue-advanced-cropper vs CropperJS implementation

## Executive Summary

For a POC comparing two image cropper libraries, a **toggle switch in the header** is the simplest effective pattern. Toggle switches are ideal for binary choices with immediate effect (perfect for swapping libraries), but require careful label clarity. State persistence via `useLocalStorage` composable is lightweight for simple preference storage. Position toggle in header for discoverability; reserve settings page for secondary options.

## Key Findings

### 1. Toggle Switch Best Practices

**When to Use:** Binary selections (on/off, Method A/Method B) with immediate effect without save confirmation.

**When NOT to Use:** Selections requiring confirmation dialog, more than 2 options, or within forms where users expect batch submission.

**Design Rules:**
- Minimum tap size: 44x44 pixels
- Use high-contrast states (accent color for ON)
- Immediate feedback required
- Clear labeling essential ("CropperJS" / "Advanced Cropper")

**Reference:** [NN/G Toggle Switch Guidelines](https://www.nngroup.com/articles/toggle-switch-guidelines/), [Cieden Toggle UX Best Practices](https://cieden.com/book/atoms/toggle-switch/toggle-switch-ux-best-practices)

### 2. Header vs Settings Placement

**Header Placement (Recommended for POC):**
- Maximum visibility
- Quick switching without navigation
- Works for frequently-toggled features
- Ideal for A/B comparisons

**Settings Placement:**
- For infrequently-changed preferences
- Reduces header clutter
- Better for secondary options
- Users expect to find settings there

**Decision:** Header toggle = higher discoverability for POC demo; move to settings if becomes advanced option later.

### 3. State Persistence - Nuxt 3 Solutions

**Option 1: VueUse `useLocalStorage` (Simplest)**
```javascript
// Composable approach
import { useLocalStorage } from '@vueuse/core'

export const useCropperPreference = () => {
  return useLocalStorage('cropper-method', 'advanced', {
    serializer: {
      read: (v: any) => v,
      write: (v: any) => v
    }
  })
}
```
- Zero-config localStorage sync
- Automatic cross-tab sync
- Works with Nuxt 3 out of box
- [VueUse Documentation](https://vueuse.org/core/uselocalstorage/)

**Option 2: Nuxt 3 `useState` (SSR-safe)**
```javascript
// For simple non-persisted state
export const useCropperMethod = () => {
  return useState('cropper-method', () => 'advanced')
}
// Manual localStorage sync if needed
```
- SSR-friendly
- Page navigation persistence
- Limited to simple data
- [Nuxt 3 State Management](https://nuxt.com/docs/3.x/getting-started/state-management)

**Recommendation for POC:** Use VueUse's `useLocalStorage` - minimal code, auto-persistence, handles browser storage edge cases.

### 4. Visual Indicators for Active Method

**Recommended Pattern:**
- Toggle switch shows current state visually
- Side-by-side preview of both methods (split-screen)
- Badge/label on cropper output showing which method generated it
- Brief toast/notification on switch ("Switched to CropperJS")

### 5. Library Comparison Context

**CropperJS (vue-cropperjs):**
- Simpler, basic feature set
- Lighter implementation
- Straightforward setup

**vue-advanced-cropper:**
- More customizable UI
- Advanced features (rotation, custom handlers)
- Better mobile support

**Switching Pattern:** Use dynamic component with v-if/computed selector:
```vue
<component
  :is="cropperMethod === 'advanced' ? AdvancedCropper : SimpleCropper"
  v-bind="cropperProps"
/>
```

**Reference:** [npm-compare: Cropper Libraries](https://npm-compare.com/vue-advanced-cropper,vue-cropperjs)

## Implementation Recommendations

### Quick Start for POC

1. **Header Toggle Component:**
   ```vue
   <div class="flex items-center gap-2">
     <span class="text-sm" :class="method === 'advanced' ? 'font-bold' : 'text-gray-500'">
       Advanced
     </span>
     <button
       @click="toggleMethod"
       :class="['toggle', { active: method === 'cropperjs' }]"
     />
     <span class="text-sm" :class="method === 'cropperjs' ? 'font-bold' : 'text-gray-500'">
       CropperJS
     </span>
   </div>
   ```

2. **Persistence Composable:**
   ```typescript
   // composables/useCropperMethod.ts
   import { useLocalStorage } from '@vueuse/core'

   export const useCropperMethod = () => {
     return useLocalStorage('cropper-lib', 'advanced')
   }
   ```

3. **Dynamic Cropper Switch:**
   ```vue
   <template>
     <component :is="CurrentCropper" />
   </template>

   <script setup>
   const method = useCropperMethod()
   const CurrentCropper = computed(() =>
     method.value === 'advanced' ? AdvancedCropper : SimpleCropper
   )
   </script>
   ```

### Common Pitfalls

- **Toggles in forms:** Don't use if requiring "Save" button - confuses users
- **Missing labels:** Always label both states clearly
- **No feedback:** Provide instant visual confirmation of state change
- **Persisting to wrong storage:** Use localStorage for cross-session, useState for single-session
- **SSR issues:** VueUse handles this automatically; manual localStorage code needs client-side guards

## Unresolved Questions

1. Should there be a visual split-screen comparison or just toggle between full-screen methods?
2. Do you want metrics/analytics on which method users prefer (implies additional tracking)?
3. Should switching methods preserve the current crop state or reset to default?
4. Is this toggle permanent or will you remove one library after POC validation?

## Resources

- [VueUse localStorage](https://vueuse.org/core/uselocalstorage/)
- [Nuxt 3 State Management](https://nuxt.com/docs/3.x/getting-started/state-management)
- [NN/G Toggle Patterns](https://www.nngroup.com/articles/toggle-switch-guidelines/)
- [Vue Advanced Cropper](https://advanced-cropper.github.io/vue-advanced-cropper/)
- [Cropper.js Documentation](https://fengyuanchen.github.io/cropperjs/)
