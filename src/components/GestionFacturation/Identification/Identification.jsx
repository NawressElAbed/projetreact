import React, { useState } from 'react'
import '../../../App.css'
import './Identification.css';
import image from '../../../assets/health-5010.gif'

const Identification = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/receptionniste');
    };

    const goToForm = () => {
        navigate('/prestationfacturee');
    }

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
                <h3>Gestion des facturations</h3>
            </div>

            <form className='form grid'>
                <h3>Identification</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="numfact">Numéro de facture</label>
                    <div className="input flex">
                    <input 
                        type="number" 
                        id='numfact' 
                        placeholder='Entrer le numéro de la facture'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="datefact">Date de facturation</label>
                    <div className="input flex">
                    <input 
                        type="Date" 
                        id='datefact' 
                        placeholder='Entrer la date de facturation'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="patient">Choisissez un patient</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="patient">
                            <option value="" disabled>Choisissez un patient</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="medecinpres">Médecin prescripteur</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='medecinpres' 
                        placeholder='Entrer le nom du médecin prescripteur'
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

export default Identification