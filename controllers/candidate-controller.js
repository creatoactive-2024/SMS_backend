const Candidate = require("../models/candidate");
const CandidateAddress = require("../models/candidate_address");
const CandidateBooking = require("../models/candidate_booking");
const { MongoError } = require("mongodb");



//create candidate
exports.createCandidate = async (req, res) => {
  try {
    const newCandidate = new Candidate(req.body);
    const savedCandidate = await newCandidate.save();
    res.status(201).json(savedCandidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



//create candidate address
exports.createCandidateAddress = async (req, res) => {
    try {
      const { candidate_id } = req.params;
  
      const newCandidateAddress = new CandidateAddress({
        candidate_id,
        address: req.body.address,
        address_addon: req.body.address_addon,
      zipcode: req.body.zipcode,
      city: req.body.city,
      state: req.body.state,
      country: req.body.country,
      country_id: req.body.country_id,
      phone: req.body.phone,
      office: req.body.office,
      cellphone: req.body.cellphone,
      email: req.body.email,
      automated_email: req.body.automated_email,
      profession: req.body.profession,
      social_security_number: req.body.social_security_number,
      fax: req.body.fax,
      company: req.body.company,
      billing_address: req.body.billing_address,
      billing_zipcode: req.body.billing_zipcode,
      billing_city: req.body.billing_city,
      billing_country_id: req.body.billing_country_id,
      billing_country: req.body.billing_country,
      emergency_relation: req.body.emergency_relation,
      emergency_name: req.body.emergency_name,
      emergency_email: req.body.emergency_email,
      emergency_language: req.body.emergency_language,
      emergency_phone: req.body.emergency_phone,
    });


    const savedCandidateAddress = await newCandidateAddress.save();
    res.status(201).json(savedCandidateAddress);
  } catch (error) {
    if (error instanceof MongoError && error.code === 11000) {
      res.status(400).json({ error: 'CandidateAddress with this candidate ID already exists.' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
};






//create candidate booking
exports.createCandidateBooking = async (req, res) => {
    try {
      const newCandidateBooking = new CandidateBooking({
        candidate_id: req.params.candidate_id, // Extracting candidate_id from URL params
        agent_name: req.body.agent_name,
        agent_id: req.body.agent_id,
        agent_employee_name: req.body.agent_employee_name,
        agent_employee_id: req.body.agent_employee_id,
        payment_method: req.body.payment_method,
        partial_payment: req.body.partial_payment,
        agent_comment: req.body.agent_comment,
        agent_currency: req.body.agent_currency,
        salesperson: req.body.salesperson,
        salesperson_id: req.body.salesperson_id,
        voucher_code: req.body.voucher_code,
        other_note: req.body.other_note,
        student_status: req.body.student_status,
        hear_about_us: req.body.hear_about_us,
      });
  
      const savedCandidateBooking = await newCandidateBooking.save();
      res.status(201).json(savedCandidateBooking);
    } catch (error) {
      if (error instanceof MongoError && error.code === 11000) {
        // Duplicate key error (code 11000) indicates a unique constraint violation
        res.status(400).json({ error: 'CandidateBooking with this candidate ID already exists.' });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  };

















  // Function to get all agent employees
exports.getAllCandidates = async (req, res) => {
  try {
    // Fetch all agent employees from the database
    const candidate = await Candidate.find();

    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// Function to get all candidate addresses
exports.getAllCandidateAddresses = async (req, res) => {
  try {
    const allCandidateAddresses = await CandidateAddress.find();
    res.status(200).json(allCandidateAddresses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




// Function to get all candidate bookings
exports.getAllCandidateBookings = async (req, res) => {
  try {
    const allCandidateBookings = await CandidateBooking.find();
    res.status(200).json(allCandidateBookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};