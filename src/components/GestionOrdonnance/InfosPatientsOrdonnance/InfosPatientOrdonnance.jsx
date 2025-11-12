import React from 'react'
import '../../../App.css'
import './InfosPatientOrdonnance.css';
import image from '../../../assets/health-5010.gif'

const InfosPatientOrdonnance = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/enteteordonnance');
    };
    const goToForm = () => {
        navigate('/medicamentprescrit');
    };

    





  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des ordonnances</h3>
          </div>

          <form className='form grid'>
            <h3>Informations patient</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="nomprenom">Nom et prénom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nomprenom' 
                    placeholder='Entrer le nom et prénom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="datenaiss">Date de naissance</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datenaiss' 
                    placeholder='Entrer la date de naissance du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="poids">Poids</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='poids' 
                    placeholder='Entrer le poids du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="allergie">Allergies connues</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='allergie' 
                    placeholder='Entrer les allergies connues du patient'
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

export default InfosPatientOrdonnance