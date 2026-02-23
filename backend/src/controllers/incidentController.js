const incidentService = require('../services/incidentService');

const incidentController = {
  async createIncident(req, res, next) {
    try {
      const result = await incidentService.createIncident(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async getAllIncidents(_req, res, next) {
    try {
      const result = incidentService.getAll();
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async getIncidentById(req, res, next) {
    try {
      const result = incidentService.getById(req.params.id);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = incidentController;
