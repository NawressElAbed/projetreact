import React from 'react'
import '../../../App.css'
import './ChampsTechniques.css';
import image from '../../../assets/health-5010.gif'

const ChampsTechniques = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/statutconfirmation');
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
            <h3>Champs Techniques</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="numdossier">Numéro de dossier</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='numdossier' 
                    placeholder='Entrer le numéro de dossier'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="refrdv">Référence RDV</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='refrdv' 
                    placeholder='Entrer la référence du rendez-vous'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="datecreation">Date de création</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datecreation' 
                    placeholder='Entrer la date de création du rendez-vous'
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

export default ChampsTechniques