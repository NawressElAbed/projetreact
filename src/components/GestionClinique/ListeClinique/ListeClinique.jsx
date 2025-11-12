import React, { useState, useEffect } from 'react';
import { servicesrvice } from '../../../serviceservice/serviceservice';
import './ListeClinique.css';
import '../../../App.css'

const ListeClinique = () => {
  const [cliniques, setCliniques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const loadCliniques = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await servicesrvice.getAllCliniques();
      setCliniques(data);
    } catch (err) {
      setError(err.message);
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCliniques();
  }, []);

  const retour = () => {
    window.location.href = '/formulaireclinique';
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette clinique ?')) {
      try {
        await servicesrvice.deleteClinique(id);
        loadCliniques();
        alert('Clinique supprimée avec succès !');
      } catch (err) {
        alert('Erreur lors de la suppression: ' + err.message);
      }
    }
  };

  const startEdit = (clinique) => {
    setEditingId(clinique.idformulaireclinique);
    setEditForm({ ...clinique });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (id) => {
    try {
      await servicesrvice.updateClinique(id, editForm);
      setEditingId(null);
      setEditForm({});
      loadCliniques();
      alert('Clinique modifiée avec succès !');
    } catch (err) {
      alert('Erreur lors de la modification: ' + err.message);
    }
  };

  if (loading) return <div className="loading-state">Chargement en cours...</div>;
  if (error) return <div className="error-state">Erreur: {error}</div>;

  return (
    <div className="liste-clinique-container">
      <h2>Liste des cliniques ({cliniques.length})</h2>
      
      <button onClick={retour} className="btn-retour">
        🔄 Retour
      </button>

      {cliniques.length === 0 ? (
        <p className="empty-message">Aucune clinique trouvée.</p>
      ) : (
        <table className="table-cliniques">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Adresse</th>
              <th>Ville</th>
              <th>Code postal</th>
              <th>Téléphone</th>
              <th>Email</th>
              <th>Site web</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cliniques.map((clinique) => (
              <tr key={clinique.idformulaireclinique}>
                <td>{clinique.idformulaireclinique}</td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="nomclinique"
                      value={editForm.nomclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.nomclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="adresseclinique"
                      value={editForm.adresseclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.adresseclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="villeclinique"
                      value={editForm.villeclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.villeclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="codepostalclinique"
                      value={editForm.codepostalclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.codepostalclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="telephoneclinique"
                      value={editForm.telephoneclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.telephoneclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="emailclinique"
                      value={editForm.emailclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.emailclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <input
                      type="text"
                      name="sitewebclinique"
                      value={editForm.sitewebclinique || ''}
                      onChange={handleEditChange}
                      className="input-edit"
                    />
                  ) : (
                    clinique.sitewebclinique
                  )}
                </td>
                <td>
                  {editingId === clinique.idformulaireclinique ? (
                    <div className="btn-actions">
                      <button 
                        onClick={() => handleUpdate(clinique.idformulaireclinique)}
                        className="btn-save"
                      >
                        💾 Sauvegarder
                      </button>
                      <button 
                        onClick={cancelEdit}
                        className="btn-cancel"
                      >
                        ❌ Annuler
                      </button>
                    </div>
                  ) : (
                    <div className="btn-actions">
                      <button 
                        onClick={() => startEdit(clinique)}
                        className="btn-edit"
                      >
                        ✏️ Modifier
                      </button>
                      <button 
                        onClick={() => handleDelete(clinique.idformulaireclinique)}
                        className="btn-delete"
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListeClinique;