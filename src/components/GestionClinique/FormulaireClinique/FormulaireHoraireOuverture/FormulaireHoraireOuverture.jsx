import React from 'react'
import '../../../../App.css';
import './FormulaireHoraireOuverture.css';
import image from '../../../../assets/health-5010.gif'

const FormulaireHoraireOuverture = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/formulaireclinique');
    };

    const goBackToForm1 = () => {
        navigate('/formulaireadministrative');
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
            <h3>Horaires d'ouverture</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="lundi">Lundi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='lundi' 
                    placeholder='Entrer heure de lundi'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="mardi">Mardi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='mardi' 
                    placeholder='Entrer heure de mardi'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="mercredi">Mercredi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='mercredi' 
                    placeholder='Entrer heure de mercredi'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="jeudi">Jeudi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='jeudi' 
                    placeholder='Entrer heure de jeudi'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="vendredi">Vendredi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='vendredi' 
                    placeholder='Entrer heure de vendredi'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="samedi">Samedi</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='samedi' 
                    placeholder='Entrer heure de samedi'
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

export default FormulaireHoraireOuverture