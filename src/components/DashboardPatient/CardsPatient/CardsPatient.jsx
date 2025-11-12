import React from 'react'
import './CardsPatient.css'
import { CardsDataPatient } from '../../../Data/Data'
import CardPatient from '../CardPatient/CardPatient'
const CardsPatient = () => {
  return (
    <div className="Cards">
        {CardsDataPatient.map((card, id)=>{
            return(
                <div className="parentContainer">
                    <CardPatient
                    title={card.title}
                    color={card.color}
                    barValue={card.barValue}
                    value={card.value}
                    png={card.png}
                    series={card.series}
                    />
                    </div>
            )
        })}
    </div>
  )
}

export default CardsPatient 