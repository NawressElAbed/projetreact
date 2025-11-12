import React from 'react'
import '../../../App.css'
import './EnteteOrdonnance.css';
import image from '../../../assets/health-5010.gif'

const EnteteOrdonnance = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/medecin');
    };
    const goToForm = () => {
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
            <h3>En-téte ordonnance</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="nommedecin">Nom du médecin</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nommedecin' 
                    placeholder='Entrer le nom du médecin'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="specialite">Spécialité</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='specialite' 
                    placeholder='Entrer la spécialité du médecin'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="numRPPS">Numéro RPPS</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='numRPPS' 
                    placeholder='Entrer le numéro RPPS du médecin'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephone">Téléphone</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='telephone' 
                    placeholder='Entrer le numéro de téléphone du cabinet'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="datepres">Date de prescription</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datepres' 
                    placeholder='Entrer la date de prescription'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="numordonnance">Numéro d'ordonnance</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='numordonnance' 
                    placeholder='Entrer le numéro de l/ordonnance'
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

export default EnteteOrdonnance