import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../../../App.css';
import image from '../../../assets/health-5010.gif'
import { servicesrvice } from '../../../serviceservice/serviceservice';

const FormulaireClinique = ({ navigate }) => {
    const [formData, setFormData] = useState({
        nomclinique: '',
        adresseclinique: '',
        villeclinique: '',
        codepostalclinique: '',
        telephoneclinique: '',
        emailclinique: '',
        sitewebclinique: ''
    });

    const [loading, setLoading] = useState(false);

    const goToDash = () => {
        navigate('/main');
    }

    const handleChange = (e) => {
        let fieldName = e.target.id;
        const idMapping = {
            'nomclinique': 'nomclinique',
            'adresseclinique': 'adresseclinique',
            'villeclinique': 'villeclinique', 
            'codepostalclinique': 'codepostalclinique',
            'telephoneclinique': 'telephoneclinique',
            'emailclinique': 'emailclinique',
            'sitewebclinique': 'sitewebclinique'
        };
        fieldName = idMapping[fieldName] || fieldName;
        setFormData({
            ...formData,
            [fieldName]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Toujours empêcher le comportement par défaut
        
        console.log('Données à envoyer:', formData);
        
        // Validation
        if (!formData.nomclinique || !formData.adresseclinique || !formData.villeclinique || !formData.codepostalclinique || !formData.telephoneclinique || !formData.emailclinique || !formData.sitewebclinique) {
            alert('Veuillez remplir tous les champs obligatoires !');
            return;
        }
        
        try {
            setLoading(true);
            // Enregistrement des données
            await servicesrvice.createClinique(formData);
            alert('Formulaire clinique enregistré avec succès !');
            
            // Réinitialiser le formulaire
            setFormData({
                nomclinique: '',
                adresseclinique: '',
                villeclinique: '',
                codepostalclinique: '',
                telephoneclinique: '',
                emailclinique: '',
                sitewebclinique: ''
            });
            
            // Navigation vers la page suivante
            navigate('/formhoraire');
            
        } catch (error) {
            console.error('Erreur détaillée:', error);
            alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='login flex'>
        <div className="container flex">
            <div className="videoDiv">
            <img src={image} alt="" />
            </div>

            <div className="formDiv flex">
            <div className="headerDiv">
                <h3>Formulaire clinique</h3>
            </div>

            <form onSubmit={handleSubmit} className='form grid'>
                <h3>Informations générales</h3>
                <div className="inputDiv">
                <div className="inputPair">
                    <label htmlFor="nomclinique">Nom du clinique</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='nomclinique' 
                        placeholder='Entrer le nom du clinique'
                        value={formData.nomclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="adresseclinique">Adresse</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='adresseclinique' 
                        placeholder='Entrer ladresse du clinique'
                        value={formData.adresseclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="villeclinique">Ville</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='villeclinique' 
                        placeholder='Entrer la ville du clinique'
                        value={formData.villeclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="codepostalclinique">Code postal</label>
                    <div className="input flex">
                    <input 
                        type="text" 
                        id='codepostalclinique' 
                        placeholder='Entrer le code postal'
                        value={formData.codepostalclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="telephoneclinique">Téléphone</label>
                    <div className="input flex">
                    <input 
                        type="tel" 
                        id='telephoneclinique' 
                        placeholder='Entrer le telephone du clinique'
                        value={formData.telephoneclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="emailclinique">Email</label>
                    <div className="input flex">
                    <input 
                        type="email" 
                        id='emailclinique' 
                        placeholder='Entrer lemail du clinique'
                        value={formData.emailclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="inputPair">
                    <label htmlFor="sitewebclinique">SiteWeb</label>
                    <div className="input flex">
                    <input 
                        type="url" 
                        id='sitewebclinique' 
                        placeholder='Entrer le siteweb du clinique'
                        value={formData.sitewebclinique}
                        onChange={handleChange}
                        required
                    />
                    </div>
                </div>
                <div className="buttonContainer">
                    <button 
                        type='submit' 
                        className='btn' 
                        id='btn2' 
                        disabled={loading}
                    >
                        {loading ? 'Enregistrement...' : 'Suivant'}
                    </button>
                    <button type='button' className='btn1' id='btn3' onClick={goToDash}>Retour</button>                 
                </div>
                </div>
            </form>
            </div>
        </div>
        </div>
    )
}

export default FormulaireClinique