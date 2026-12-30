import { useEffect, useState, type ChangeEvent } from 'react'
import { Link } from 'react-router'
import { saveCropPhoto } from '../lib/saveCrop'

const button = 'flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-2xl text-base font-semibold focus-within:outline-2'

export default function Scan() {
  const [photo, setPhoto] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

async function handleSave() {
  if (!photo) return
  setSaving(true)
  setMessage('')
  try {
    await saveCropPhoto(photo)
    setMessage('Photo saved.')
  } catch (err) {
    setMessage(err instanceof Error ? err.message : 'Could not save.')
  }
  setSaving(false)
}

  function choosePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) { setPhoto(file); setMessage('') }
    e.target.value = '' // lets you pick the same photo again
  }

  useEffect(() => {
    if (!photo) return
    const url = URL.createObjectURL(photo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [photo])

  return (
    <main className="mx-auto flex flex-1 w-full max-w-[390px] flex-col bg-[#eef5e4] text-left leading-[1.35] text-[#132a1a]">
      
      <div className="flex flex-col gap-3.5 px-4 py-[18px]">
        <div className="flex h-[348px] items-center justify-center overflow-hidden rounded-[28px] border-4 border-dashed border-[#14532d] bg-[#dcebcd] font-semibold">
          {preview
            ? <img src={preview} alt="Your leaf" className="size-full object-contain" />
            : <p>Place one leaf inside the frame</p>}
        </div>

        <label className={`${button} bg-[#ffc531]`}>
          Take photo
          <input type="file" accept="image/*" capture="environment" onChange={choosePhoto} className="sr-only" />
        </label>
        <label className={`${button} bg-white`}>
          Upload from phone
          <input type="file" accept="image/*" onChange={choosePhoto} className="sr-only" />
        </label>
        {photo && (
  <button className={`${button} bg-[#14532d] text-white`} onClick={handleSave} disabled={saving}>
    {saving ? 'Saving…' : 'Save photo'}
  </button>
)}
        <button className={`${button} bg-white`} onClick={() => setMessage('Voice description is coming soon.')}>
          Describe by voice
        </button>

        {message && <p role="status">{message}</p>}
        <Link to="/home" className="text-center underline">Back to Home</Link>
      </div>
    </main>
  )
}