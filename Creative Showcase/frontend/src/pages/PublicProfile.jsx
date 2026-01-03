
import { useParams, useEffect, useState } from 'react'
import { getImagesByUsername } from '../services/api'

export default function PublicProfile() {
  const { username } = useParams()
  const [images, setImages] = useState([])

  useEffect(() => {
    getImagesByUsername(username).then(res => setImages(res.data))
  }, [username])

  return (
    <div className="p-10">
      <h2 className="text-3xl mb-6">{username}'s Gallery</h2>
      <div className="columns-3 gap-4">
        {images.map(img => <img key={img._id} src={img.url} className="mb-4 rounded"/>)}
      </div>
    </div>
  )
}
