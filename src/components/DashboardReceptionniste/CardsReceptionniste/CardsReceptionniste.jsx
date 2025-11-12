import React from 'react'
import './CardsReceptionniste.css'
import { CardsDataReceptionniste } from '../../../Data/Data'
import CardReceptionniste from '../CardReceptionniste/CardReceptionniste'
const CardsReceptionniste = () => {
  return (
    <div className="Cards">
        {CardsDataReceptionniste.map((card, id)=>{
            return(
                <div className="parentContainer">
                    <CardReceptionniste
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

export default CardsReceptionniste