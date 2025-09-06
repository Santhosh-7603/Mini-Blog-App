import { useEffect, useState } from 'react'
import postdata from '../data/data'

function UseFetch() {
    const [data, setData] = useState([])

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setData(postdata)
        },1000)
        return ()=>{clearTimeout(timer)}
    },[])

    return data;
}

export default UseFetch;