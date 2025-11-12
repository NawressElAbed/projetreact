import React from 'react'
import '../../../App.css'
import './CoordonneesContact.css';
import image from '../../../assets/health-5010.gif'

const CoordonneesContact = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infosidentite');
    };

    const goToForm = () => {
        navigate('/situationadministrative');
    }
    

    





  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des patients</h3>
          </div>

          <form className='form grid'>
            <h3>Coordonnées et Contact</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="adressepostale">Adresse postale complète</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='adressepostale' 
                    placeholder='Entrer l/adresse postale complète du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephoneport">Téléphone portable</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='telephoneport' 
                    placeholder='Entrer le téléphone portable du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="email">Adresse email</label>
                <div className="input flex">
                  <input 
                    type="email" 
                    id='email' 
                    placeholder='Entrer l/adresse email du patient'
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

export default CoordonneesContact