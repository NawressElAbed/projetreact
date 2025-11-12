import React from 'react'
import '../../../App.css'
import './ExamenClinique.css';
import image from '../../../assets/health-5010.gif'

const ExamenClinique = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/histoiremaladie');
    };

    const goToForm = () => {
        navigate('/suivi');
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
            <h3>Examen Clinique</h3>
            <div className="inputDiv">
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
                <label htmlFor="taille">Taille</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='taille' 
                    placeholder='Entrer la taille du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="imc">IMC</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='imc' 
                    placeholder=''
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="tension">Tension artérielle</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='tension' 
                    placeholder='Entrer la tension artérielle du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="frequencecardiaque">Fréquence cardiaque</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='frequencecardiaque' 
                    placeholder='Entrer la frequence cardiaque du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="temperature">Température</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='temperature' 
                    placeholder='Entrer la température du patient'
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

export default ExamenClinique