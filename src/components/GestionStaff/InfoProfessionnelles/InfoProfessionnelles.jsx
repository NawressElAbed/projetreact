import React, { useState } from 'react'
import '../../../App.css';
import './InfoProfessionnelles.css';
import image from '../../../assets/health-5010.gif'

const InfoProfessionnelles = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/infopersonnelle'); 
    };

    const goToCoordonnees = () => {
        navigate('/coordonnees'); 
    };

    const options = ["Médecin", "Infirmier(e)", "Aide-soignant(e)", "Secrétaire médical(e)", "Administratif(ve)", "Technicien de laboratoire", "Autre"];
    const [selectedValue, setSelectedValue] = useState("");
    const [autreSpecialite, setAutreSpecialite] = useState("");

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutreSpecialiteChange = (e) => {
        setAutreSpecialite(e.target.value);
    };

    const isMedecinSelected = selectedValue === "Médecin";
    const isInfirmierSelected = selectedValue === "Infirmier(e)";
    const isAidesoignantSelected = selectedValue === "Aide-soignant(e)";
    const isTechnicienlaboratoireSelected = selectedValue === "Technicien de laboratoire";
    const isSecretaireMedicaleSelected  = selectedValue === "Secrétaire médical(e)";
    const isAdministratifSelected = selectedValue === "Administratif(ve)";
    const isAutreSelected = selectedValue === "Autre";

    
    return (
        <div className='login flex'>
            <div className="container flex">
                <div className="videoDiv">
                    <img src={image} alt="" />
                </div>

                <div className="formDiv flex">
                    <div className="headerDiv">
                        <h3>Gestion du staff</h3>
                    </div>

                    <form className='form grid'>
                        <h3>Informations professionnelles</h3>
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

                            {isMedecinSelected && (
                                <div className="medecin-fields">
                                    <div className="inputPair">
                                        <label htmlFor="specialiteMedicale">Spécialité médicale</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='specialiteMedicale' 
                                                placeholder='Ex: Cardiologie, Pédiatrie...'
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="inputPair">
                                        <label htmlFor="numeroRPPS">Numéro RPPS</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='numeroRPPS' 
                                                placeholder='Entrer le numéro RPPS'
                                            />
                                        </div>
                                    </div>

                                     <div className="inputPair">
                                        <label htmlFor="diplômes">Diplômes</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='diplômes' 
                                                placeholder='Entrer vos diplômes'
                                            />
                                        </div>
                                    </div>

                                    <div className="inputPair">
                                        <label htmlFor="Anneesexperience">Années d'expérience</label>
                                        <div className="input flex">
                                            <input 
                                                type="number" 
                                                id='Anneesexperience' 
                                                placeholder="Entrer le nombre de vos années d'experiences"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(isInfirmierSelected || isAidesoignantSelected || isTechnicienlaboratoireSelected) && (
                                <div>
                                    <div className="inputPair">
                                        <label htmlFor="numeroADELI">Numéro ADELI</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='numeroADELI' 
                                                placeholder='Ajouter votre numéro ADELI'
                                                value={autreSpecialite}
                                                onChange={handleAutreSpecialiteChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="inputPair">
                                        <label htmlFor="diplômes">Diplômes</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='diplômes' 
                                                placeholder='Entrer vos diplômes'
                                            />
                                        </div>
                                    </div>

                                    <div className="inputPair">
                                        <label htmlFor="Anneesexperience">Années d'expérience</label>
                                        <div className="input flex">
                                            <input 
                                                type="number" 
                                                id='Anneesexperience' 
                                                placeholder="Entrer le nombre de vos années d'experiences"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(isSecretaireMedicaleSelected || isAdministratifSelected || isAutreSelected) && (
                                <div>
                                    <div className="inputPair">
                                        <label htmlFor="diplômes">Diplômes</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='diplômes' 
                                                placeholder='Entrer vos diplômes'
                                            />
                                        </div>
                                    </div>

                                    <div className="inputPair">
                                        <label htmlFor="Anneesexperience">Années d'expérience</label>
                                        <div className="input flex">
                                            <input 
                                                type="number" 
                                                id='Anneesexperience' 
                                                placeholder="Entrer le nombre de vos années d'experiences"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(isAutreSelected) && (
                                <div>
                                    <div className="inputPair">
                                        <label htmlFor="autre">Autres</label>
                                        <div className="input flex">
                                            <input 
                                                type="text" 
                                                id='autre' 
                                                placeholder='Entrer votre profession'
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="buttonContainer">
                                <button type='button' className='btn' onClick={goToCoordonnees}>Suivant</button>
                                <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default InfoProfessionnelles;