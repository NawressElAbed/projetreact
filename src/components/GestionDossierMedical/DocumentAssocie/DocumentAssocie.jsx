import React from 'react'
import '../../../App.css'
import './DocumentAssocie.css';
import image from '../../../assets/health-5010.gif'

const DocumentAssocie = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/suivi');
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
            <h3>Documents associés</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="examenpara">Examens paracliniques</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='examenpara' 
                    placeholder='Entrer les examens paracliniques du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="ordonnance">Ordonnances</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='ordonnance' 
                    placeholder='Entrer les ordonnances du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="courriermedical">Courriers médicaux</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='courriermedical' 
                    placeholder='Entrer les courriers médicaux du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="certificatmedical">Certificats médicaux</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='certificatmedical' 
                    placeholder='Entrer les certificats médicaux du patient'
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

export default DocumentAssocie