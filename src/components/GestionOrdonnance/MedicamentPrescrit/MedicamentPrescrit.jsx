import React from 'react'
import '../../../App.css'
import './MedicamentPrescrit.css';
import image from '../../../assets/health-5010.gif'

const MedicamentPrescrit = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infospatientordonnance');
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
            <h3>Medicaments prescrits</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="denomination">Dénomination</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='denomination' 
                    placeholder='Entrer la dénomination du médicament'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="forme">Forme galénique</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='forme' 
                    placeholder='Entrer la forme galénique du médicament'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="dosage">Dosage</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='dosage' 
                    placeholder='Entrer le dosage du médicament'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="psologie">Posologie détaillée</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='psologie' 
                    placeholder='Entrer la psologie détaillée du médicament'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="dureetrait">Durée du traitement</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='dureetrait' 
                    placeholder='Entrer la durée du traitement'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="dureetrait">Durée du traitement</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='dureetrait' 
                    placeholder='Entrer la durée du traitement'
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

export default MedicamentPrescrit