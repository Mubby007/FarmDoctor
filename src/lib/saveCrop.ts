import { supabase } from './supabase'

async function shrink(file: File): Promise<Blob> {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, 1200 / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = image.width * scale
  canvas.height = image.height * scale
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Could not read photo'))), 'image/jpeg', 0.8))
}

export async function saveCropPhoto(file: File) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Please log in first.')

  const path = `${user.id}/${crypto.randomUUID()}.jpg`
  const upload = await supabase.storage.from('crop-photos')
    .upload(path, await shrink(file), { contentType: 'image/jpeg' })
  if (upload.error) throw upload.error

  const { error } = await supabase.from('crop_checks').insert({ photo_path: path })
  if (error) throw error
}