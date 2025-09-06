// import { useContext } from "react";
// import { bookContext } from '../Context/Context'
// import { Link } from "react-router-dom";

// function ShowProducts() {
//   const contextValue =  useContext(bookContext)
//   const {products} = contextValue;
  
//   return (<div>
//     <h1>Popular Manga Books</h1>
//     <div className=" cards flex flex-wrap justify-center gap-12 mx-auto py-32">
//     {
//     products.map((book)=>(
//       <Link 
//       to={`/product/${book.id}`}
//       className="card relative rounded-2xl shadow-lg w-[280px] h-[400px] cursor-pointer overflow-hidden group hover:shadow-2xl" 
//       key={book.id}>
//           <img
//           className='w-full  h-full object-cover ' 
//           src={book.img} alt={book.name} />
//           <div className="cardContent absolute bottom-0 left-0 w-full h-1/3 bg-black/80   text-white p-4 flex flex-col justify-center items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
//           <h1 className='text-[24px] text-center'>{book.name}</h1>
//           <h1>${book.price}</h1>
//           <h1>Rating : {book.rating}</h1>
//           </div>
//       </Link>
//     ))
//   }
//     </div>
//   </div>);
// }

// export default ShowProducts;


import { useContext } from "react";
import { bookContext } from '../Context/Context'
import { Link } from "react-router-dom";

function ShowProducts() {
  const contextValue =  useContext(bookContext)
  const {products} = contextValue;
  
  return (
    <div className="pt-24 px-4 min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100">
      <h1 className="text-4xl font-extrabold text-center text-blue-600 mb-10 drop-shadow-lg tracking-tight">
        Popular Manga Books
      </h1>
      <div className="flex flex-wrap justify-center gap-12 mx-auto py-10">
        {
          products.map((book) => (
            <Link 
              to={`/product/${book.id}`}
              className="relative rounded-2xl shadow-lg w-[280px] h-[400px] cursor-pointer overflow-hidden group hover:shadow-2xl bg-white border border-blue-100 transition-transform hover:-translate-y-2"
              key={book.id}
            >
              <img
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                src={book.img} alt={book.name} 
              />
              <div className="absolute bottom-0 left-0 w-full h-2/5 bg-gradient-to-t from-black/90 via-black/80 to-transparent text-white p-4 flex flex-col justify-center items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out rounded-b-2xl">
                <h1 className="text-[22px] font-bold text-center mb-1">{book.name}</h1>
                <h1 className="text-lg font-semibold mb-1">${book.price}</h1>
                <h1 className="text-base">Rating : <span className="font-bold text-yellow-300">{book.rating}</span></h1>
              </div>
              <div className="absolute top-3 left-3 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                Manga
              </div>
            </Link>
          ))
        }
      </div>
    </div>
  );
}

export default ShowProducts;
