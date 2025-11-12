import React, {useState} from 'react'
import '../../../App.css'
import './PriseCharge.css';
import image from '../../../assets/health-5010.gif'

const PriseCharge = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/calcultotal');
    };

    const goToForm= () => {
        navigate('/paiement');
    };
    
    const options = ["Sécurité sociale", "Mutuelle"];
    const [selectedValue, setSelectedValue] = useState("");
    const [autrePrise, setAutrePrise] = useState("");

    const handleChange = (e) => {
        setSelectedValue(e.target.value);
    };

    const handleAutrePriseChange = (e) => {
        setAutrePrise(e.target.value);
    };

    const isSecuriteSelected = selectedValue === "Sécurité sociale";
    const isMutuelleSelected = selectedValue === "Mutuelle";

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
                <h3>Prise en charge</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="organisme">Choisissez l'organisme de prise en charge</label>
                    <div className="input flex">
                        <select onChange={handleChange} value={selectedValue} id="organisme">
                            <option value="" disabled>Choisissez un organisme</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                {(isSecuriteSelected || isMutuelleSelected) && (
                                    <div>
                                        <div className="inputPair">
                                            <label htmlFor="taux">Taux</label>
                                            <div className="input flex">
                                                <input 
                                                    type="text" 
                                                    id='taux' 
                                                    placeholder='Ajouter le taux de prise en charge'
                                                    value={autrePrise}
                                                    onChange={handleAutrePriseChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="inputPair">
                                            <label htmlFor="montant">Montant</label>
                                            <div className="input flex">
                                                <input 
                                                    type="text" 
                                                    id='montant' 
                                                    placeholder='Entrer le montant pris en charge'
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                <div className="inputPair">
                    <label htmlFor="ticket">Ticket modérateur</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='ticket' 
                        placeholder='Entrer le ticket modérateur'
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="franchise">Franchise médicale</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='franchise' 
                        placeholder='Entrer la franchise médicale'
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

export default PriseCharge