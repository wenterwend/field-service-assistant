import { create } from 'zustand';
import axios from 'axios';

const useIncidentStore = create((set) => ({
  incidents: [],
  currentAnalysis: null,
  isLoading: false,
  error: null,

  submitIncident: async (formData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post('http://localhost:3001/api/v1/incidents', formData);
      const analysis = response.data.data;
      set((state) => ({
        currentAnalysis: analysis,
        incidents: [...state.incidents, analysis],
        isLoading: false,
      }));
    } catch (err) {
      set({
        error: err.response?.data?.error ?? err.message,
        isLoading: false,
      });
    }
  },

  clearAnalysis: () => set({ currentAnalysis: null }),

  clearError: () => set({ error: null }),
}));

export default useIncidentStore;
