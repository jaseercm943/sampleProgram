import React from 'react'
import { Link } from 'react-router-dom'


function Base() {
    api()
      
    
  return (
    <div>
        <h1>MUHAMMED JASEER C M</h1>
        <Link to={'/second'}>Gmail</Link>
    </div>
  )
}

export default Base