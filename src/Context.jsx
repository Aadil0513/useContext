import React, { createContext, useContext } from 'react'
import{UserContext} from "./App"
import User from './test/test1/User'


export const userD =  createContext()
const Context = () => {
    
    const user = useContext(UserContext);
    const userValue ="Rana Aadil"

  return ( <div><h2>User: {user}</h2>
  
  <userD.Provider value={userValue}>

    <User/>
  </userD.Provider>
  
  </div>
  
  )
}

export default Context