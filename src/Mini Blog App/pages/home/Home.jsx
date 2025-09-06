import { BrowserRouter, Routes, Route } from "react-router-dom"
import ShowPost from "../show post/ShowPost"
import NewPost from "../new post/NewPost"
import Post from "../post/Post"

const Home = () => {
  return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Post/>}></Route>
            <Route path="/show/:id" element={<ShowPost/>}></Route>
            <Route path="/new" element={<NewPost/>}></Route>
            <Route path="*" element={<h1>Error 404 : Page Not Found !</h1>}></Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default Home