import React, { useState } from 'react'
import '../../App.css';
import './GestionAgenda.css';
import image from '../../assets/health-5010.gif'

const Agenda = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/medecin'); 
    };

    const goToForm = () => {
        navigate('/infospratiques'); 
    };

    const options = ["Ahmed Ben Hammouda", "Sourour Amri", "Amira Zoghlemi", "Mohamed Ali Trabelsi", "Leila Saidi"];
    const [selectedValue, setSelectedValue] = useState("");
    const [autrePatient, setAutrePatient] = useState("");

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutrePatientChange = (e) => {
        setAutrePatient(e.target.value);
    };

    return (
        <div className='login flex'>
            <div className="container flex">
                <div className="videoDiv">
                    <img src={image} alt="" />
                </div>

                <div className="formDiv flex">
                    <div className="headerDiv">
                        <h3>Gestion du rendez-vous</h3>
                    </div>

                    <form className='form grid'>
                        <h3>Informations de base du rendez-vous</h3>
                        <div className="inputDiv">
                            <select onChange={handleChange} value={selectedValue}>
                                <option value="" disabled>Choisissez un patient</option>
                                {options.map((option, index) => (
                                    <option key={index} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                            <p>Vous avez sélectionné : {selectedValue}</p>
                            
                            <div className="inputPair">
                                <label htmlFor="dateRendezVous">Date du rendez-vous</label>
                                <div className="input flex">
                                    <input 
                                        type="date" 
                                        id='dateRendezVous' 
                                    />
                                </div>
                            </div>

                            <div className="inputPair">
                                <label htmlFor="heureRendezVous">Heure du rendez-vous</label>
                                <div className="input flex">
                                    <input 
                                        type="time" 
                                        id='heureRendezVous' 
                                    />
                                </div>
                            </div>

                            <div className="inputPair">
                                <label htmlFor="motif">Motif de la consultation</label>
                                <div className="input flex">
                                    <textarea 
                                        id='motif' 
                                        placeholder='Décrire le motif de la consultation'
                                        rows="3"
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

export default Agenda;