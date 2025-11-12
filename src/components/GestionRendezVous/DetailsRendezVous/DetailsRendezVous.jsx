import React, { useState} from 'react'
import '../../../App.css'
import './DetailsRendezVous.css';
import image from '../../../assets/health-5010.gif'

const DetailsRendezVous = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infosprincipales');
    };
    
    const goToForm = () => {
      navigate('/detailsrendezvous2')
    }
 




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
            <h3>Details des rendez-vous</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="daterendezvous">Date du rendez-vous</label>
                <div className="input flex">
                  <input 
                    type="date" 
                    id='daterendezvous' 
                    placeholder='Entrer la date de rendez-vous du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="heurerendezvous">Heure du rendez-vous</label>
                <div className="input flex">
                  <input 
                    type="time" 
                    id='heurerendezvous' 
                    placeholder='Entrer l\heure du rendez-vous de patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="duree">Durée estimée</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='duree' 
                    placeholder='Entrer la durée estimée de consultation'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephone">Téléphone</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='telephone' 
                    placeholder='Entrer le numéro de téléphone du patient'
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

export default DetailsRendezVous