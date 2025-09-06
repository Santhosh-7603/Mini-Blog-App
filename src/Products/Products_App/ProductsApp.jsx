import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../Home/Home'
import Product from '../Product/Product'
import AddProduct from '../Add Product/AddProduct'
import ShowProducts from '../ShowProducts/ShowProducts'
import RootLayout from '../Layout/RootLayout'
import Context from '../Context/Context'
import Bug from '../Bug/Bug'

function ProductsApp() {
  return (

    <Context>
    <div className=''>
        <BrowserRouter>
            <Routes>
                <Route element={<RootLayout/>}>
                <Route path='/' element={<Home/>} > </Route>
                <Route path='/products' element={<ShowProducts/>} > </Route>
                <Route path='/product/:id' element={<Product/>} > </Route>
                <Route path='/add' element={<AddProduct/>} > </Route>
                <Route path='/bug' element={<Bug/>} > </Route>
                </Route>
                  <Route path='*' element={<Bug/>}></Route>
            </Routes>
        </BrowserRouter>
    </div>
    </Context>
  )
}

export default ProductsApp