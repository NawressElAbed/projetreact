import React from 'react'
import '../../../App.css'
import './InfosIdentite.css';
import image from '../../../assets/health-5010.gif'

const InfosIdentite = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/receptionniste');
    };

    const goToForm = () => {
        navigate('/coordonneescontact');
    };
    
    

    





  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des patients</h3>
          </div>

          <form className='form grid'>
            <h3>Informations d'identité</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="civilite">Civilité</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='civilite' 
                    placeholder='Entrer la civilité du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="datenaisspatient">Date de naissance</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datenaisspatient' 
                    placeholder='Entrer la date de naissance du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="prenom">Prénom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='prenom' 
                    placeholder='Entrer le prenom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="nom">Nom</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='nom' 
                    placeholder='Entrer le nom du patient'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="lieunaiss">Lieu de naissance</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='lieunaiss' 
                    placeholder='Entrer le lieu de naissance du patient'
                  />
                </div>
              </div>
               <div className="inputPair">
                <label htmlFor="genre">Genre</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='genre' 
                    placeholder='Entrer le genre du patient'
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

export default InfosIdentite