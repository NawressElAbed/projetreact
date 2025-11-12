import React from 'react'
import '../../../App.css'
import './InfosPrincipales.css';
import image from '../../../assets/health-5010.gif'

const InformationsPrincipales = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/receptionniste');
    };

    const goToForm = () => {
        navigate('/detailsrendezvous')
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
            <h3>Informations principales</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="nompatient">Nom du patient</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nompatient' 
                    placeholder='Entrer le nom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="prenompatient">Prénom du patient</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='prenompatient' 
                    placeholder='Entrer le prenom du patient'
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
                <label htmlFor="telephone">Téléphone</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='telephone' 
                    placeholder='Entrer le numéro de téléphone du patient'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="email">Email</label>
                <div className="input flex">
                  <input 
                    type="email" 
                    id='email' 
                    placeholder='Entrer l\email du patient'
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

export default InformationsPrincipales