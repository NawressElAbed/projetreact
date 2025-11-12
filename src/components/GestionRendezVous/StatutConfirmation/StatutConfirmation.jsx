import React, { useState} from 'react'
import '../../../App.css'
import './StatutConfirmation.css';
import image from '../../../assets/health-5010.gif'

const StatutConfirmation = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/detailsrendezvous2');
    };

    const goToForm = () => {
        navigate('/champstechniques')
    }
    
  const options = ["Confirmé", "En attente", "Annulé"];
         const [selectedValue, setSelectedValue] = useState("");
         const [autreStatut, setAutreStatut] = useState("");
     
         const handleChange = (e) => {
             setSelectedValue(e.target.value);
         };
     
         const handleAutreStatutChange = (e) => {
             setAutreStatut(e.target.value);
         };


         const options1 = ["SMS", "Email", "Téléphone"];
         const [selectedValue1, setSelectedValue1] = useState("");
         const [autreMoyen, setAutreMoyen] = useState("");
     
         const handleChange1 = (e) => {
             setSelectedValue(e.target.value);
         };
     
         const handleAutreMoyenChange = (e) => {
             setAutreMoyen(e.target.value);
         };

          const [selectedOption, setSelectedOption] = useState('');
         
             const handleChange2 = (event) => {
                 setSelectedOption(event.target.value);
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
            <h3>Statut et Confirmation</h3>
            <div className="inputDiv">
              <div className="inputPair">
                    <label htmlFor="statut">Choisissez un statut de rendez-vous</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="statut">
                            <option value="" disabled>Choisissez un statut de rendez-vous</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="moyen">Choisissez un moyen de confirmation</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="moyen">
                            <option value="" disabled>Choisissez un moyen de confirmation</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
             <div>
                    <h3>Rappel automatique </h3>
                    
                    <label>
                    <input
                        type="radio"
                        value="oui"
                        checked={selectedOption === 'oui'}
                        onChange={handleChange}
                    />
                    Oui
                    </label>
                    
                    <label>
                    <input
                        type="radio"
                        value="non"
                        checked={selectedOption === 'non'}
                        onChange={handleChange}
                    />
                    Non
                    </label>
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

export default StatutConfirmation