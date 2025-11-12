import React from 'react'
import '../../../App.css'
import './IdentitePatient.css';
import image from '../../../assets/health-5010.gif'

const IdentitePatient = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/medecin');
    };

    const goToForm = () => {
        navigate('/identite2');
    };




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
            <h3>Identité de patient</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="nom">Nom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nom' 
                    placeholder='Entrer le nom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="prenom">Prénom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='prenom' 
                    placeholder='Entrer le prénom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="datenaissance">Date de naissance</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datenaissance' 
                    placeholder='Entrer la date de naissance du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="genre">Genre</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='genre' 
                    placeholder='Entrer le genre du patient'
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

export default IdentitePatient