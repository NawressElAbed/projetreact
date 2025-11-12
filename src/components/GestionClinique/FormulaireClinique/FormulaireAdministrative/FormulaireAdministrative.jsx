import React from 'react'
import '../../../../App.css';
import './FormulaireAdministrative.css';
import image from '../../../../assets/health-5010.gif'

const FormulaireAdministrative = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/formhoraire');
    };
    const goBackToForm1 = () => {
        navigate('/formulairetechnique');
    };

  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Formulaire clinique</h3>
          </div>

          <form className='form grid'>
            <h3>Informations Administratives</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="numeroAgrement">Numero Agrement</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='numeroAgrement' 
                    placeholder='Entrer le numero Agrement'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="directeur">Directeur</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='directeur' 
                    placeholder='Entrer le directeur'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="dateCreation">Date de creation</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='dateCreation' 
                    placeholder='Entrer la date de creation'
                  />
                </div>
              </div>
              <div className="buttonContainer">
                <button type='button' className='btn' onClick={goBackToForm1}>Suivant</button>
                <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default FormulaireAdministrative