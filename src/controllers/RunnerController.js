const runnerService = require('../services/RunnerService');

class RunnerController {
  async createRunner(req, res) {
    try {
      const runnerData = req.body;
      const runner = runnerService.createRunner(runnerData);
      res.status(201).json(runner);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new RunnerController();