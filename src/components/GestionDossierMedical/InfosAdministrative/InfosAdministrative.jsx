import React, {useState} from 'react'
import '../../../App.css'
import './InfosAdministrative.css';
import image from '../../../assets/health-5010.gif'

const InfosAdministrative = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/identitepatient');
    };

    const goToForm = () => {
        navigate('/histoiremaladie');
    };

    const options = ["Sécurité sociale", "Mutuelle"];
        const [selectedValue, setSelectedValue] = useState("");
    
        const handleChange = (e) => {
            setSelectedValue(e.target.value);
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
            <h3>Informations administrative</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="datecreationdossier">Date de création du dossier</label>
                <div className="input flex">
                  <input 
                    type="Date" 
                    id='datecreationdossier' 
                    placeholder='Entrer la date de création du dossier'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="numuniquedossier">Numéro unique du dossier</label>
                <div className="input flex">
                  <input 
                    type="number" 
                    id='numuniquedossier' 
                    placeholder='Entrer le numéro unique du dossier'
                  />
                </div>
              </div>
              <div className="inputPair">
                <label htmlFor="medecintraitant">Médecin traitant</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='medecintraitant' 
                    placeholder='Entrer le medecin traitant'
                  />
                </div>
              </div>
              <div className="inputDiv">
                            <select onChange={handleChange} value={selectedValue}>
                                <option value="" disabled>Choisissez une couverture sociale</option>
                                {options.map((option, index) => (
                                    <option key={index} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                            <p>Vous avez sélectionné : {selectedValue}</p>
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

export default InfosAdministrative