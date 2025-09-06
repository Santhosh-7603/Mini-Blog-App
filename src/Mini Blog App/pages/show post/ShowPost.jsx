import { useParams } from "react-router-dom"
import UseFetch from "../fetch/UseFetch"


const ShowPost = () => {
    const {id} = useParams()
    const data = UseFetch()
    const post = data.find((p)=>(p.id.toString() === id))

  return (
    <div>   
        {
            data.length === 0 ? 
                <h1>Loading...</h1>
                :(!post) ? 
                <h1>Oops! Post Not Found</h1>
                :<div className="post">
                        <h1>{post.id}</h1>
                        <h1>{post.title}</h1>
                        <h1>{post.content}</h1>
                </div>
        }
    </div>
  )
}

export default ShowPost