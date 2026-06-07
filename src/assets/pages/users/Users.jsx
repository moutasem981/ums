import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'

export default function Users() {

    const getusers = async ()=>{
        const response = await axios.get("https://ums12.runasp.net/api/users");
        return response.data ;
    }

    const{data,isLoading,isError,error} = useQuery ({
        queryKey:['users'],
        queryFn:getusers,
        staleTime:1000 * 60 * 3,
    });
  
    if(isLoading)
        return <h2>loding...</h2>

    if(isError)
        return <h2>error...{error}</h2>

    return(
        <>
        <h1>users</h1>
        <div>
            
            {
                data.users.map((user)=>
                    <h2>{user.name}</h2>
                )
            }
        </div>
        </>
    )
}
