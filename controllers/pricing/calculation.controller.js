const pricingService = require("../pricing/services/pricingCalculation.service");

exports.calculatePrice = async (req, res) => {
  try {
    const result = await pricingService.calculatePrice(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
