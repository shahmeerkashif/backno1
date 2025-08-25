import { useEffect, useState } from 'react'
import { api } from '../api/http'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const sections = [
  { key: 'factory', title: 'Our Factory' },
  { key: 'machinery', title: 'Our Machinery' },
  { key: 'showroom', title: 'Our Showroom' },
  { key: 'products', title: 'Our Product Gallery' },
]

export default function Gallery() {
  const [images, setImages] = useState({})
  const [modal, setModal] = useState(null)

  useEffect(() => {
    Promise.all(
      sections.map((s) => api.get('/gallery', { params: { section: s.key } }).then((res) => [s.key, res.data]))
    ).then((pairs) => setImages(Object.fromEntries(pairs))).catch(() => {})
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {sections.map((s) => (
        <div key={s.key}>
          <h2 className="text-lg font-semibold mb-3">{s.title}</h2>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={8}
            slidesPerView={2}
            breakpoints={{ 768: { slidesPerView: 4 } }}
          >
            {(images[s.key] || []).map((img) => (
              <SwiperSlide key={img._id}>
                <button onClick={()=> setModal(img)} className="aspect-square w-full bg-black/5" aria-label="Open image" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ))}
      {modal && (
        <div className="fixed inset-0 bg-black/70 grid place-items-center" onClick={()=> setModal(null)}>
          <div className="bg-white p-4 max-w-3xl w-full" role="dialog" aria-modal>
            <div className="aspect-video bg-black/5" />
            <button className="mt-3 px-4 py-2 border" onClick={()=> setModal(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

