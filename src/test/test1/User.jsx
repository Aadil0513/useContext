import React, { useContext } from 'react'

import { userD } from '../../Context'

const User = () => {

    const user = useContext(userD)
  return (
    <h1>user2:{user}</h1>
  )
}

export default User