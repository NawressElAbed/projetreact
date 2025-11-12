import React from 'react'
import '../../../App.css'
import './HistoireMaladie.css';
import image from '../../../assets/health-5010.gif'

const HistoireMaladie = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infosadministrative');
    };

    const goToForm= () => {
        navigate('/examenclinique');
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
            <h3>Histoire de la maladie</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="motifconsultation">Motif de consultation</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='motifconsultation' 
                    placeholder='Entrer la motif de consultation'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="histoiremaladieactuelle">Histoire de la maladie actuelle</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='histoiremaladieactuelle' 
                    placeholder='Entrer l/histoire de la maladie actuelle'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="symptomesactuels">Symptômes actuels</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='symptomesactuels' 
                    placeholder='Entrer les symptômes actuels'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="traitementcours">Traitements en cours</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='traitementcours' 
                    placeholder='Entrer les traitements en cours'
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

export default HistoireMaladie