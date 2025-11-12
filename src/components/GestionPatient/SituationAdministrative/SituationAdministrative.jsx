import React, { useState } from 'react'
import '../../../App.css'
import './SituationAdministrative.css';
import image from '../../../assets/health-5010.gif'

const SituationAdministrative = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/coordonneescontact');
    };

    const [selectedOption, setSelectedOption] = useState('');

    const handleChange = (event) => {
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
                <h3>Gestion des patients</h3>
            </div>

            <form className='form grid'>
                <h3>Situation administrative</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="numsecuritesoc">Numéro de sécurité sociale</label>
                    <div className="input flex">
                    <input 
                        type="number" 
                        id='numsecuritesoc' 
                        placeholder='Entrer le numéro de sécurité sociale du patient'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="caisseassu">Caisse d'assurance maladie</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='caisseassu' 
                        placeholder='Entrer la caisse d assurance maladie du patient'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="dateexpire">Date d'expiration de la carte vitale</label>
                    <div className="input flex">
                    <input 
                        type="Date" 
                        id='dateexpire' 
                        placeholder='Entrer la date d expiration de la carte vitale du patient'
                    />
                    </div>
                </div>
                <div>
                    <h3>Couverture maladie universelle (CMU)</h3>
                    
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
                <div>
                    <h3>Affection Longue Durée (ALD)</h3>
                    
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
                    <button type='button' className='btn' id='btn2'>Suivant</button>
                    <button type='button' className='btn1' id='btn3' onClick={goBackToForm}>Retour</button>
                </div>
                </div>
            </form>
            </div>
        </div>
        </div>
    )
}

export default SituationAdministrative