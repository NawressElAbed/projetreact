import axios from 'axios';

// Votre backend NestJS est sur le port 3000
const API = axios.create({
  baseURL: 'http://localhost:3000', // Backend NestJS
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Gestion des erreurs globale
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

export const servicesrvice = {
  createClinique: async (data) => {
    try {
      const response = await API.post('/formulaire-clinique', data); // ✅ Bon endpoint
      return response.data;
    } catch (error) {
      console.error('Error creating clinique:', error);
      throw error;
    }
  },
  
  getAllCliniques: async () => {
    try {
      const response = await API.get('/formulaire-clinique'); // ✅ Bon endpoint
      return response.data;
    } catch (error) {
      console.error('Error fetching cliniques:', error);
      throw error;
    }
  },
  
  getCliniqueById: async (idformulaireclinique) => {
    try {
      const response = await API.get(`/formulaire-clinique/${idformulaireclinique}`); // ✅ Bon endpoint
      return response.data;
    } catch (error) {
      console.error('Error fetching clinique by id:', error);
      throw error;
    }
  },
  
  updateClinique: async (idformulaireclinique, data) => {
    try {
      // Votre backend utilise PUT, pas PATCH
      const response = await API.put(`/formulaire-clinique/${idformulaireclinique}`, data); // ✅ PUT au lieu de PATCH
      return response.data;
    } catch (error) {
      console.error('Error updating clinique:', error);
      throw error;
    }
  },
  
  deleteClinique: async (idformulaireclinique) => {
    try {
      const response = await API.delete(`/formulaire-clinique/${idformulaireclinique}`); // ✅ Bon endpoint
      return response.data;
    } catch (error) {
      console.error('Error deleting clinique:', error);
      throw error;
    }
  },

  
}