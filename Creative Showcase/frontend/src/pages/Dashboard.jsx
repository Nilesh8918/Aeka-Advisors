
import { useState } from 'react'
import { uploadImage } from '../services/api'

export default function Dashboard() {
  const [file, setFile] = useState(null)

  const upload = async () => {
    const formData = new FormData()
    formData.append('image', file)
    formData.append('username', localStorage.getItem('username'))
    await uploadImage(formData)
    alert('Uploaded')
  }

  return (
    <div className="p-10">
      <input type="file" onChange={e=>setFile(e.target.files[0])}/>
      <button onClick={upload} className="ml-4 bg-indigo-600 p-2 rounded">Upload</button>
    </div>
  )
}
