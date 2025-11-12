import React from 'react'
import '../../../App.css'
import './CalculTotal.css';
import image from '../../../assets/health-5010.gif'

const CalculTotal = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/prestationfacturee');
    };

    const goToForm = () => {
        navigate('/prisecharge');
    }
    

    





  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des facturations</h3>
          </div>

          <form className='form grid'>
            <h3>Calculs et Totaux</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="soustot">Sous-total</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='soustot' 
                    placeholder='Entrer le sous-total'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="totttc">Total TTC</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='totttc' 
                    placeholder='Entrer le total TTC'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="montantpaye">Montant déjà payé</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='montantpaye' 
                    placeholder='Entrer le montant déjà payé'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="restepaye">Reste à payer</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='restepaye' 
                    placeholder='Entrer le reste à payer'
                  />
                </div>
              </div>
              <div className="buttonContainer">
                <button type='button' className='btn' onClick={goToForm}>Suivant</button>
                <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CalculTotal