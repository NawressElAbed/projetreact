import React, { useState } from 'react'
import '../../../App.css'
import './PrestationFacturee.css';
import image from '../../../assets/health-5010.gif'

const PrestationFacturee = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/identification');
    };

    const goToForm = () => {
        navigate('/calcultotal');
    }

    const options = ["CCAM", "NGP"];
    const [selectedValue, setSelectedValue] = useState("");
    const [autreActe, setAutreActe] = useState("");

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutreActeChange = (e) => {
        setAutreActe(e.target.value);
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
                <h3>Prestations facturées</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="datecons">Date de la consultation</label>
                    <div className="input flex">
                    <input 
                        type="Date" 
                        id='datecons' 
                        placeholder='Entrer la date de la consultation'
                    />
                    </div>
                </div>
                <div className="inputPair">
                        <label htmlFor="acte">Choisissez un acte</label>
                        <div className="input flex">
                            <select onChange={handleChange} value={selectedValue} id="acte">
                                <option value="" disabled>Choisissez un acte</option>
                                {options.map((option, index) => (
                                    <option key={index} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                <div className="inputPair">
                    <label htmlFor="libelle">Libellé de l'acte</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='libelle' 
                        placeholder='Entrer le libellé de l/acte'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="tarif">Tarif de base</label>
                    <div className="input flex">
                    <input 
                        type="number" 
                        id='tarif' 
                        placeholder='Entrer le tarif de base'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="depassement">Dépassement d'honoraires</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='depassement' 
                        placeholder='Entrer le dépassement d/honoraires'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="quantite">Quantité</label>
                    <div className="input flex">
                    <input 
                        type="number" 
                        id='quantite' 
                        placeholder='Entrer la quantité'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="montanttot">Montant total par acte</label>
                    <div className="input flex">
                    <input 
                        type="number" 
                        id='montanttot' 
                        placeholder='Entrer le montant total par acte'
                    />
                    </div>
                </div>
                <div className="buttonContainer">
                    <button type='button' className='btn' id='btn2' onClick={goToForm}>Suivant</button>
                    <button type='button' className='btn1' id='btn3' onClick={goBackToForm}>Retour</button>
                </div>
                </div>
            </form>
            </div>
        </div>
        </div>
    )
}

export default PrestationFacturee