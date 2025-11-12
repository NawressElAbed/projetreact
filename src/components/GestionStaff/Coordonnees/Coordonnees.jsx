import React from 'react'
import '../../../App.css';
import './Coordonnees.css';
import image from '../../../assets/health-5010.gif'

const Coordonnees = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infoprofessionnelle');
    };




  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Formulaire Staff</h3>
          </div>

          <form className='form grid'>
            <h3>Coordonnees</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="emailprofessionnel">Email professionnel</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='emailprofessionnel' 
                    placeholder='Entrer votre email professionnel'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephoneprofessionnel">Téléphone professionnel</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='telephoneprofessionnel' 
                    placeholder='Entrer votre telephone professionnel'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="telephoneportable">Téléphone portable</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='telephoneportable' 
                    placeholder='Entrer votre telephone portable'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="adresseprofessionnelle">Adresse professionnelle</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='adresseprofessionnelle' 
                    placeholder='Entrer votre adresse professionnelle'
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

export default Coordonnees