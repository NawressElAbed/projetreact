import React from 'react'
import './CardsMedecin.css'
import { CardsDataMedecin } from '../../../Data/Data'
import CardMedecin from '../CardMedecin/CardMedecin'
const CardsMedecin = () => {
  return (
    <div className="Cards">
        {CardsDataMedecin.map((card, id)=>{
            return(
                <div className="parentContainer">
                    <CardMedecin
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

export default CardsMedecin 