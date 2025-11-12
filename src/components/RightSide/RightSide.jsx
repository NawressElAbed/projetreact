import React from 'react'
import './RightSide.css'
import Medecins from '../Medecins/Medecins'

const RightSide = () => {
  return (
    <div className="RightSide">
        <div>
            <h3>Médecins</h3>
            <Medecins />
        </div>
    </div>
  )
}

export default RightSide