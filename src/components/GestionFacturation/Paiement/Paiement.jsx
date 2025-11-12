import React, { useState } from 'react'
import '../../../App.css'
import './Paiement.css';
import image from '../../../assets/health-5010.gif'

const Paiement = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/prisecharge');
    };


    const options = ["Espèces", "Carte", "Chèque", "Virement"];
    const [selectedValue, setSelectedValue] = useState("");
    const [autreMode, setAutreMode] = useState("");

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutreModeChange = (e) => {
        setAutreMode(e.target.value);
    };

    const options1 = ["Payé", "En attente", "Impayé"];
    const [selectedValue1, setSelectedValue1] = useState("");
    const [autreStatut, setAutreStatut] = useState("");

    const handleChange1 = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutreStatutChange = (e) => {
        setAutreStatut(e.target.value);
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
                <h3>Paiement</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="mode">Choisissez un mode de paiement</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="mode">
                            <option value="" disabled>Choisissez un mode</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="statut">Choisissez un status de paiement</label>
                    <div className="input flex">
                        <select onChange={handleChange1} value={selectedValue1} id="statut">
                            <option value="" disabled>Choisissez un statut</option>
                            {options1.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="datepai">Date de paiement</label>
                    <div className="input flex">
                    <input 
                        type="Date" 
                        id='datepai' 
                        placeholder='Entrer la date de paiement'
                    />
                    </div>
                </div>
                 <div className="inputPair">
                    <label htmlFor="refpai">Référence du paiement</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='refpai' 
                        placeholder='Entrer la reférence du paiement'
                    />
                    </div>
                </div>
                <div className="buttonContainer">
                    <button type='button' className='btn'>Suivant</button>
                    <button type='button' className='btn1' onClick={goBackToForm}>Retour</button>
                </div>
                </div>
            </form>
            </div>
        </div>
        </div>
    )
}

export default Paiement