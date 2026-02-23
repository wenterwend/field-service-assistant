const { randomUUID } = require('crypto');
const incidentRepository = require('../repositories/incidentRepository');
const { analyzeIncident } = require('./aiService');

const incidentService = {
  /**
   * Validates input, runs AI analysis, persists and returns the new incident.
   * @param {object} data - Raw incident data from the request body.
   * @returns {Promise<object>} The saved incident with aiAnalysis populated.
   */
  async createIncident(data) {
    if (!data.equipmentId || !data.description || !data.reportedBy) {
      throw new Error('Missing required fields');
    }

    const incident = {
      id: randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...data,
    };

    incident.aiAnalysis = await analyzeIncident(incident);
    incident.status = 'analyzed';

    return incidentRepository.save(incident);
  },

  /**
   * Returns all incidents.
   * @returns {object[]}
   */
  getAll() {
    return incidentRepository.findAll();
  },

  /**
   * Returns the incident with the given id.
   * @param {string} id
   * @returns {object}
   * @throws {Error} If no incident with that id exists.
   */
  getById(id) {
    const incident = incidentRepository.findById(id);
    if (!incident) throw new Error('Incident not found');
    return incident;
  },
};

module.exports = incidentService;
