import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="pt-20 min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-green-100">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-blue-600 drop-shadow-lg tracking-tight mb-6">
          Welcome to Bluey Anime Books !
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-10">
          Discover, collect, and share your favorite anime books. Browse our curated manga collection or add your own!
        </p>
        <Link
          to={'/products'}
          className="px-8 py-2 hover:scale-x-105 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-lg text-2xl font-bold  hover:bg-blue-600 transition duration-300"
        >
          Explore
        </Link>
      </div>
    </div>
  )
}

export default Home

