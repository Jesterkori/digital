// Shrinks an image file in the browser and returns it as a data: URL, so a
// profile photo or company logo can be stored with the account itself
// (uploaded files on the server are lost on every redeploy).

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read this image file'))
    }
    img.src = url
  })
}

/**
 * @param {File} file image chosen by the user
 * @param {{ maxSize?: number, type?: 'image/jpeg' | 'image/png', quality?: number }} options
 *   maxSize: longest side in pixels; png keeps transparency (logos), jpeg is smaller (photos)
 */
export async function resizeImageToDataUrl(file, { maxSize = 256, type = 'image/jpeg', quality = 0.85 } = {}) {
  const img = await loadImage(file)
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
  const width = Math.max(1, Math.round(img.width * scale))
  const height = Math.max(1, Math.round(img.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (type === 'image/jpeg') {
    // JPEG has no transparency: put transparent areas on white, not black
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
  }
  ctx.drawImage(img, 0, 0, width, height)
  return canvas.toDataURL(type, quality)
}
