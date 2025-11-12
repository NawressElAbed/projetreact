import React from 'react'
import '../../../App.css'
import image from '../../../assets/health-5010.gif'

const IdentitePatient = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/identitepatient');
    };

    const goToForm = () => {
        navigate('/infosadministrative');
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
                <label htmlFor="lieunaissance">Lieu de naissance</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='lieunaissance' 
                    placeholder='Entrer le lieu de naissance du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="adressecomplete">Adresse complète</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='adresssecomplete' 
                    placeholder='Entrer l\adresse complète du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephone">Téléphone</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='telephone' 
                    placeholder='Entrer le numéro de téléphone du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="email">Email</label>
                <div className="input flex">
                  <input 
                    type="text" 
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

export default IdentitePatient