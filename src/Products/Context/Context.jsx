import jjk from '../mangabooks/jjk.jpeg'
import mha from '../mangabooks//myHeroAcademia.jpeg'
import op from '../mangabooks/onepiece.jpeg';
import tad from '../mangabooks/tad.jpeg';
import naruto from '../mangabooks/naruto.jpeg';
import ds from '../mangabooks/ds.jpeg';
import { createContext, useState } from "react"

export const bookContext = createContext()


function Context({children}) {
      const books = [
    {
      id: "650f1a2b3c4d5e6f7890abcd",
      name: "Jujutsu Kaisen Vol. 30",
      price: 9.99,
      rating: 4.8,
      img: jjk,
    },
    {
      id: "650f1a2b3c4d5e6f7890abce",
      name: "One Piece Vol. 111",
      price: 10.49,
      rating: 4.9,
      img: op,
       },
    {
      id: "650f1a2b3c4d5e6f7890abcf",
      name: "My Hero Academia Vol. 42",
      price: 8.99,
      rating: 4.7,
      img: mha,
    },
    {
      id: "650f1a2b3c4d5e6f7890abd0",
      name: "The Apothecary Diaries Vol. 15",
      price: 12.99,
      rating: 4.6,
      img: tad,
    },
    {
    id: "650f1a2b3c4d5e6f7890abd3",
    name: "Naruto Vol. 1",
    price: 8.99,
    rating: 4.7,
    img: naruto,
   },
    {
      id: "650f1a2b3c4d5e6f7890abd4",
      name: "Demon Slayer Vol. 1",
      price: 9.49,
      rating: 4.8,
      img: ds,
    }
    
];
      const [products, setProducts] = useState(books)
return (
    <div>
        <bookContext.Provider value={{products, setProducts}}>
            {children}
        </bookContext.Provider>
    </div>
  )
}

export default Context