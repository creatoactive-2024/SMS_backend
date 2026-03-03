// controllers/employeeController.js
const Employee = require('../../models/agencyemployees');

const getEmployeesByAgentName = async (req, res) => {
  const { agentName } = req.body;

  if (!agentName) {
    return res.status(400).json({ message: 'Agent name is required' });
  }

  try {
    const employees = await Employee.find({ agent: agentName });
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching employees', error });
  }
};

module.exports = { getEmployeesByAgentName };
