import React from 'react'
import '../../../../App.css';
import './FormulaireTechnique.css';
import image from '../../../../assets/health-5010.gif'

const FormulaireTechnique = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/formulaireadministrative');
    };

    const goTo = () => {
      navigate('/liste-cliniques')
    }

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
            <h3>Technique et soutien</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="techniciens maintenance">Techniciens de maintenance</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='techniciens maintenance' 
                    placeholder='Entrer les techniciens de maintenance'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="agentsentretien">Agents d'entretien</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='agentsentretien' 
                    placeholder='Entrer les agents d\entretien'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="securite">Securite</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='securite' 
                    placeholder='Entrer la securite'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="informaticien">Informaticien</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='informaticien' 
                    placeholder='Entrer l\informaticien'
                  />
                </div>
              </div>
              <div className="buttonContainer">
                <button type='button' className='btn' onClick={goTo}>Suivant</button>
                <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default FormulaireTechnique