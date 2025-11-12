import React from 'react'
import '../../../App.css'
import './Suivi.css';
import image from '../../../assets/health-5010.gif'

const Suivi = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/examenclinique');
    };

    const goToForm = () => {
        navigate('/documentassocie');
    }





  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des dossiers médicaux</h3>
          </div>

          <form className='form grid'>
            <h3>Suivi</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="dateprochain">Date de prochain rendez-vous</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='dateprochain' 
                    placeholder='Entrer la date de prochain rendez-vous'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="compterendu">Compte-rendu de consultation</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='compterendu' 
                    placeholder='Entrer le compte-rendu de consultation'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="evolutiontraitement">Évolution sous traitement</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='evolutiontraitement' 
                    placeholder='Entrer l/évolution sous traitement'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="effetsecondaire">Effets secondaires observés</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='effetsecondaire' 
                    placeholder='Entrer les effets secondaires observés'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="modificationther">Modifications thérapeutiques</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='modificationther' 
                    placeholder='Entrer les modifications thérapeutiques'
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

export default Suivi