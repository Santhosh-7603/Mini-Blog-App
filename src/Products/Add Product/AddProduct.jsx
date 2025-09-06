import React, { useContext, useState, useRef, useEffect } from 'react'
import { bookContext } from '../Context/Context'
import { Link } from 'react-router-dom'

// Helper function to generate unique id
function generateId() {
  const chars = 'abcdef0123456789'
  let id = ''
  for (let i = 0; i < 24; i++) {
    id += chars[Math.floor(Math.random() * chars.length)]
  }
  return id
}

function AddProduct() {
  const { setProducts } = useContext(bookContext)

  const [datas, setDatas] = useState({
    name: '',
    price: '',
    rating: '',
    img: '',
    // description: '', // Uncomment when adding description
  })

  const [showAlert, setShowAlert] = useState(false)
  const [progress, setProgress] = useState(100)
  const progressRef = useRef()

  useEffect(() => {
    if (showAlert) {
      setProgress(100)
      progressRef.current = setInterval(() => {
        setProgress(prev => prev > 0 ? prev - 2 : 0)
      }, 60)
      const timeout = setTimeout(() => {
        setShowAlert(false)
        clearInterval(progressRef.current)
      }, 3000)
      return () => {
        clearInterval(progressRef.current)
        clearTimeout(timeout)
      }
    }
  }, [showAlert])

  const handleChange = (e) => {
    const { name, value } = e.target
    setDatas(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newBook = { ...datas, id: generateId() }
    setProducts(prev => ([...prev, newBook]))
    setDatas({
      name: '',
      price: '',
      rating: '',
      img: '',
      // description: '',
    })
    setShowAlert(true)
  }

  return (
    <div className="pt-24 min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-green-100">
      {/* Alert Message */}
      {showAlert && (
        <div className="fixed top-8 right-8 z-50">
          <div className="relative flex flex-col items-start gap-2 px-6 py-3 rounded-lg bg-green-500 text-white shadow-lg animate-slide-in border border-green-600 min-w-[270px]">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-semibold">Book successfully added!</span>
            </div>
            {/* Progress Bar as border bottom */}
            <div className="absolute left-0 bottom-0 w-full">
              <div className="h-1 bg-green-700/40 rounded-b-lg overflow-hidden">
                <div
                  className="h-full bg-white/90 transition-all duration-60"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-xl w-full mx-auto bg-white shadow-2xl rounded-2xl p-10 border border-blue-100 relative">
        <Link
          to="/products"
          className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
        <h2 className="text-3xl font-extrabold mb-8 text-center text-blue-600 tracking-tight drop-shadow">Add New Book</h2>
        <form className="space-y-7" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Book Name</label>
            <input
              type="text"
              name="name"
              value={datas.name}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm"
              placeholder="Enter book name"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Book Price</label>
            <input
              type="number"
              name="price"
              value={datas.price}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm"
              placeholder="Enter price"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Book Rating</label>
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="0.1"
              value={datas.rating}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm"
              placeholder="Enter rating (0-5)"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Book Image URL</label>
            <input
              type="url"
              name="img"
              value={datas.img}
              onChange={handleChange}
              className="w-full border border-blue-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow-sm"
              placeholder="Enter image URL"
              required
            />
          </div>
          {/* 
          <div>
            <label className="block text-gray-700 font-medium mb-2">Description <span className="text-gray-400">(Optional)</span></label>
            <textarea
              name="description"
              value={datas.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter description"
              rows={3}
            />
          </div>
          */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 rounded-lg font-bold text-lg shadow-lg hover:scale-105 transition"
          >
            Add Book
          </button>
        </form>
      </div>
      {/* Animation for alert */}
      <style>{`
        .animate-slide-in {
          animation: slide-in 0.5s cubic-bezier(.4,0,.2,1);
        }
        @keyframes slide-in {
          0% { opacity: 0; transform: translateX(40px) scale(0.95); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
      `}</style>
    </div>
  )
}

export default AddProduct