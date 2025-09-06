// Actually this is View Anime Book Page .)

import { useContext } from "react"
import { bookContext } from "../Context/Context"
import { useParams, Link, useNavigate } from "react-router-dom"
import { FaArrowAltCircleLeft } from "react-icons/fa"

function Product() {
  const navigate = useNavigate()
  const { products } = useContext(bookContext)
  const { id } = useParams()
  const product = products.find((book) => book.id == id)

  if (!product) {
    navigate('/bug')
    return null
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 flex items-center justify-center">
      <div className="flex flex-col md:flex-row w-full max-w-5xl justify-center items-start gap-12 bg-white rounded-2xl shadow-2xl p-10 border border-blue-100">
        <div className="w-full md:w-[40%] h-[340px] md:h-[500px] rounded-xl overflow-hidden shadow-lg border border-blue-200 bg-blue-50 flex items-center justify-center">
          <img
            className="w-full h-full object-cover rounded-xl"
            src={product.img} alt={product.name} />
        </div>
        <div className="w-full md:w-[60%] flex flex-col gap-6 justify-center">
          <h1 className='text-4xl md:text-5xl font-extrabold text-blue-600 drop-shadow mb-2'>{product.name}</h1>
          <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-2">${product.price}</h1>
          <h1 className="text-2xl md:text-3xl font-semibold text-yellow-500 mb-4">Rating : <span className="text-yellow-400">{product.rating}</span></h1>
          <Link
            to={'/products'}
            className="flex gap-3 items-center text-blue-500 font-bold text-lg hover:underline hover:text-blue-700 transition mt-6"
          >
            <FaArrowAltCircleLeft className="text-2xl" /> Back to All Books
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Product