import React, { useState } from 'react'
import '../../App.css';
import './GestionServices.css';
import image from '../../assets/health-5010.gif'

const GestionServices = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/main');
    };

     const goBackToForm1 = () => {
        navigate('/consultation');
    };

    const options = ["Médecine générale", "Pédiatrie", "Gynécologie", "Cardiologie", "Dermatologie", "Ophtalmologie", "Radiologie", "Dentisterie"];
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
                        <h3>Configuration des services</h3>
                    </div>

                    <form className='form grid'>
                        <h3>Spécialités proposées</h3>
                        <div className="inputDiv">
                            <select onChange={handleChange} value={selectedValue}>
                                <option value="" disabled>Choisissez une spécialité</option>
                                {options.map((option, index) => (
                                    <option key={index} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                            <p>Vous avez sélectionné : {selectedValue}</p>
                            <div className="inputPair">
                <label htmlFor="autre">Autres</label>
                <div className="input flex">
                  <input 
                    type="text" 
                    id='autre' 
                    placeholder='Préciser la spécialité que tu veux'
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

export default GestionServices