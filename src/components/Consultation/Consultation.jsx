import React, { useState } from 'react'
import '../../App.css';
import './Consultation.css';
import image from '../../assets/health-5010.gif'

const Consultation = ({ navigate }) => {
    const goBackToForm = () => {
        navigate('/specialite');
    };

    const [selectedConsultation, setSelectedConsultation] = useState('');

    const handleConsultationChange = (e) => {
        setSelectedConsultation(e.target.value);
    };

    const consultationTypes = [
        { value: 'standard', label: 'Consultation standard' },
        { value: 'longue', label: 'Consultation longue' },
        { value: 'urgence', label: 'Consultation urgence' },
        { value: 'domicile', label: 'Consultation domicile' }
    ];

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
            <h3>Type de consultation</h3>
            <div className="inputDiv">
              <div className="inputPair">
                <label htmlFor="typeConsultation">Choisir le type de consultation</label>
                <div className="input flex">
                  <select 
                    id='typeConsultation'
                    value={selectedConsultation}
                    onChange={handleConsultationChange}
                  >
                    <option value="">Sélectionnez une consultation</option>
                    {consultationTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                            {type.label}
                        </option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedConsultation && (
                <div className="inputPair">
                  <label htmlFor={`duree${selectedConsultation}`}>Durée et prix pour {consultationTypes.find(t => t.value === selectedConsultation)?.label}</label>
                  <div className="input flex">
                    <input 
                      type="text" 
                      id={`duree${selectedConsultation}`} 
                      placeholder='Durée en minutes'
                    />
                    <input 
                      type="text" 
                      id={`prix${selectedConsultation}`} 
                      placeholder='Prix en euros'
                    />
                  </div>
                </div>
              )}

              {selectedConsultation === 'domicile' && (
                <div className="inputPair">
                  <label htmlFor="disponibledomicile">Disponible</label>
                  <div className="input flex">
                    <select id='disponibledomicile'>
                      <option value="">Choisir</option>
                      <option value="oui">OUI</option>
                      <option value="non">NON</option>
                    </select>
                  </div>
                </div>
              )}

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

export default Consultation