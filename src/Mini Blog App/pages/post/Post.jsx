import { Link } from 'react-router-dom'
import UseFetch from '../fetch/UseFetch'

const Post = () => {
    const data = UseFetch();
  return (  
    <div className="main h-screen">
    
    <div className="posts flex justify-center items-center flex-col">
    {
        data.length === 0 ? <h1 className='text-center'>Loading</h1> 
        : data.map((post)=>(
            <Link className="post  bg-slate-300" key={post.id} to={`/show/${post.id}`}>
                <h1>{post.id}</h1>
                <h1>{post.title}</h1>
            </Link>    
        ))
    }
    </div >
    </div>
  
  )
}

export default Post