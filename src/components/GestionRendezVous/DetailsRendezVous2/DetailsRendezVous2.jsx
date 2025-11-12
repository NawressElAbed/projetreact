import React, { useState} from 'react'
import '../../../App.css'
import './DetailsRendezVous2.css';
import image from '../../../assets/health-5010.gif'

const DetailsRendezVous2 = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/detailsrendezvous');
    };

    const goToForm = () => {
        navigate('/statutconfirmation');
    }
    

     const options = ["Première visite", "Consultation de suivi", "Urgence", "Contrôle", "Spécialité spécifique"];
        const [selectedValue, setSelectedValue] = useState("");
        const [autreType, setAutreType] = useState("");
    
        const handleChange = (e) => {
            setSelectedValue(e.target.value);
        };
    
        const handleAutreTypeChange = (e) => {
            setAutreType(e.target.value);
        };
    
 




  return (
    <div className='login flex'>
      <div className="container flex">
        <div className="videoDiv">
          <img src={image} alt="" />
        </div>

        <div className="formDiv flex">
          <div className="headerDiv">
            <h3>Gestion des rendez-vous</h3>
          </div>

          <form className='form grid'>
            <h3>Details des rendez-vous</h3>
            <div className="inputDiv">
               <div className="inputPair">
                <label htmlFor="email">Email</label>
                <div className="input flex">
                  <input 
                    type="email" 
                    id='email' 
                    placeholder='Entrer l\email du patient'
                  />
                </div>
              </div>

              <div className="inputPair">
                <label htmlFor="medecin">Medecin</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='medecin' 
                    placeholder='Entrer le nom du medecin'
                  />
                </div>
              </div>

               <div className="inputPair">
                    <label htmlFor="type">Choisissez un type de consultation</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="type">
                            <option value="" disabled>Choisissez un type de consultation</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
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

export default DetailsRendezVous2