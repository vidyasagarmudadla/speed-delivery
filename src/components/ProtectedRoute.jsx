import { useUser } from '@clerk/clerk-react'
import React, { useEffect } from 'react'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {

    const {user} = useUser();

    useEffect(()=>{
  if(!user){
      alert('Please sign in first to continue 😊')
    }
    },[])
  

  return (
    <div>
      {
        user ? children : <Navigate to='/' />
      }
    </div>
  )
}

export default ProtectedRoute
