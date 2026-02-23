/** @type {Array<{id: string, equipmentId: string, equipmentType: string, location: string, description: string, reportedBy: string, createdAt: string, status: string, aiAnalysis: string|null}>} */
const incidents = [];

const incidentRepository = {
  /**
   * Returns all incidents.
   * @returns {typeof incidents}
   */
  findAll() {
    return incidents;
  },

  /**
   * Returns the incident with the given id, or undefined if not found.
   * @param {string} id
   * @returns {typeof incidents[0]|undefined}
   */
  findById(id) {
    return incidents.find((incident) => incident.id === id);
  },

  /**
   * Adds an incident to the store and returns it.
   * @param {typeof incidents[0]} incident
   * @returns {typeof incidents[0]}
   */
  save(incident) {
    incidents.push(incident);
    return incident;
  },

  /**
   * Merges updates into the incident with the given id.
   * Returns the updated incident, or null if not found.
   * @param {string} id
   * @param {Partial<typeof incidents[0]>} updates
   * @returns {typeof incidents[0]|null}
   */
  update(id, updates) {
    const incident = incidents.find((i) => i.id === id);
    if (!incident) return null;
    Object.assign(incident, updates);
    return incident;
  },
};

module.exports = incidentRepository;
