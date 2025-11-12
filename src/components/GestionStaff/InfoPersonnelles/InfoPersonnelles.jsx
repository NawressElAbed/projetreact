import React from 'react'
import '../../../App.css';
import './InfoPersonnelles.css';
import image from '../../../assets/health-5010.gif'

const InfoPersonnelles = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/main');
    };

    const goBackToForm1 = () => {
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
            <h3>Informations personnelles</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="civilite">Civilité</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='civilite' 
                    placeholder='Entrer votre civilite'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="nom">Nom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nom' 
                    placeholder='Entrer votre nom'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="prenom">Prenom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='prenom' 
                    placeholder='Entrer votre prenom'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="datenaiss">Date de naissance</label>
                <div className="input flex">
                  <input 
                    type="date" 
                    id='datenaiss' 
                    placeholder='Entrer votre date de naissance'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="photo">Photo professionnelle</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='photo' 
                    placeholder='Ajouter votre photo'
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

export default InfoPersonnelles