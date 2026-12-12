import { useEffect, useState } from "react";

const useFetchData = <T,>(endpoint:string) => {
    const [data,setData]=useState<T[]>([])
    const fetchData=async()=>{
        try{
            const response = await fetch(`http://localhost:3000/${endpoint}`)
            const js = await response.json()
            setData(js)
        }catch(error){
            console.log(error);
        }
    }
    useEffect(()=>{
        fetchData()
    },[])
    return {
        data
    };
}
 
export default useFetchData;