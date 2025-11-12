import React from 'react'
import './Medecins.css'
import { MedecinsData } from '../../Data/Data'

const Medecins = () => {
  return (
    <div className="Medecins">
        {MedecinsData.map((medecin)=>{
            return(
                <div className="medecin">
                    <img src={medecin.img} alt="" />
                    <div style={{marginBottom: '0.5rem'}}>
                        <div>
                        <span>{medecin.name}</span>
                        <br></br>
                        <span>{medecin.specialite}</span>
                    </div>
                    </div>
                    </div>
            )
        })}
    </div>
  )
}

export default Medecins