/**
 * Composable for image file validation and reading
 * Supports JPEG, PNG, WebP, GIF with 10MB max size
 */
export const useImageFile = () => {
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  const MAX_SIZE = 10 * 1024 * 1024 // 10MB

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { valid: false, error: '対応していない形式です。JPEG, PNG, WebP, GIFのみ対応しています。' }
    }
    if (file.size > MAX_SIZE) {
      return { valid: false, error: 'ファイルサイズが大きすぎます。10MB以下にしてください。' }
    }
    return { valid: true }
  }

  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'))
      reader.readAsDataURL(file)
    })
  }

  return { validateFile, readFileAsDataURL, ALLOWED_TYPES, MAX_SIZE }
}
