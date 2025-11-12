import React from 'react'
import '../../../App.css'
import './InfosPratiques.css';
import image from '../../../assets/health-5010.gif'

const InfosPratiques = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/agenda');
    };




  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des rendez-vous</h3>
          </div>

          <form className='form grid'>
            <h3>Informations pratiques</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="lieuconsultation">Lieu de consultation</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='lieuconsultation' 
                    placeholder='Entrer votre lieu de consultation'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="salle">Salle</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='salle' 
                    placeholder='Entrer votre salle'
                  />
                </div>
              </div>
              <div className="buttonContainer">
                <button type='button' className='btn'>Suivant</button>
                <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default InfosPratiques