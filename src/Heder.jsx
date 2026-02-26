import React, { useContext } from 'react'
import NaveBar from './NaveBar'
import Contexts from './UseContext'

function Heder() {
    const datas = useContext(Contexts)
  return (
    <div>
     <h1>{datas}</h1>
    </div>
  )
}

export default Heder
