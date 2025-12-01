/**
 * Composable for managing cropped images with localStorage persistence
 * Provides CRUD operations and automatic persistence
 */
export interface CroppedImage {
  id: string
  dataUrl: string
  aspectRatio: string
  createdAt: number
}

const STORAGE_KEY = 'cropped-images'
const MAX_IMAGES = 30 // Prevent memory issues on mobile

// Validate data URL is a safe image format
const isValidDataUrl = (url: string): boolean => {
  if (typeof url !== 'string') return false
  // Only allow image data URLs with safe MIME types
  const validPrefixes = [
    'data:image/jpeg;base64,',
    'data:image/png;base64,',
    'data:image/webp;base64,',
    'data:image/gif;base64,',
  ]
  return validPrefixes.some(prefix => url.startsWith(prefix))
}

// Validate aspect ratio format (accepts "自由" for free mode)
const isValidAspectRatio = (ratio: string): boolean => {
  if (typeof ratio !== 'string') return false
  if (ratio === '自由') return true // Allow free aspect ratio
  return /^\d+:\d+$/.test(ratio) && ratio.length <= 10
}

// Validate single image object
const isValidImage = (img: unknown): img is CroppedImage => {
  if (!img || typeof img !== 'object') return false
  const obj = img as Record<string, unknown>
  return (
    typeof obj.id === 'string' &&
    obj.id.length > 0 &&
    obj.id.length <= 50 &&
    isValidDataUrl(obj.dataUrl as string) &&
    isValidAspectRatio(obj.aspectRatio as string) &&
    typeof obj.createdAt === 'number' &&
    obj.createdAt > 0
  )
}

// Validate and sanitize parsed data
const validateStoredImages = (data: unknown): CroppedImage[] => {
  if (!Array.isArray(data)) return []
  return data.filter(isValidImage).slice(0, MAX_IMAGES)
}

export const useCroppedImages = () => {
  const images = useState<CroppedImage[]>('croppedImages', () => [])
  const isLoaded = useState('imagesLoaded', () => false)
  const storageError = useState<string | null>('storageError', () => null)

  // Generate unique ID
  const generateId = () => `img_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`

  // Add new image (with validation)
  const addImage = (dataUrl: string, aspectRatio: string) => {
    if (!isValidDataUrl(dataUrl)) {
      storageError.value = '無効な画像形式です'
      return false
    }
    if (!isValidAspectRatio(aspectRatio)) {
      storageError.value = '無効なアスペクト比です'
      return false
    }

    // Enforce max images limit
    if (images.value.length >= MAX_IMAGES) {
      storageError.value = `最大${MAX_IMAGES}枚までです。古い画像を削除してください。`
      return false
    }

    const newImage: CroppedImage = {
      id: generateId(),
      dataUrl,
      aspectRatio,
      createdAt: Date.now(),
    }
    images.value = [newImage, ...images.value]
    saveToStorage()
    storageError.value = null
    return true
  }

  // Remove image by ID
  const removeImage = (id: string) => {
    images.value = images.value.filter(img => img.id !== id)
    saveToStorage()
  }

  // Save to localStorage
  const saveToStorage = () => {
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(images.value))
        storageError.value = null
      } catch (e) {
        if (e instanceof DOMException && e.name === 'QuotaExceededError') {
          storageError.value = 'ストレージ容量が不足しています。古い画像を削除してください。'
        }
      }
    }
  }

  // Load from localStorage (with validation)
  const loadFromStorage = () => {
    if (import.meta.client && !isLoaded.value) {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const parsed = JSON.parse(stored)
          // Validate all loaded data to prevent XSS/injection
          images.value = validateStoredImages(parsed)
        }
        isLoaded.value = true
      } catch {
        // Invalid JSON - clear corrupted data
        localStorage.removeItem(STORAGE_KEY)
        images.value = []
        isLoaded.value = true
      }
    }
  }

  // Clear all images
  const clearAll = () => {
    images.value = []
    if (import.meta.client) {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  return {
    images: readonly(images),
    isLoaded: readonly(isLoaded),
    storageError: readonly(storageError),
    addImage,
    removeImage,
    loadFromStorage,
    clearAll,
    MAX_IMAGES,
  }
}
