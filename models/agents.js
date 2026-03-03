const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({
  active: { type: String },
  name: { type: String },
  nickname: { type: String },
  category_id: { type: Number },
  category_name: { type: String },
  agent_group_id: { type: String },
  agent_group_name: { type: [String] },
  limit_available: { type: String },
  website: { type: String },
  address: { type: String },
  address_addon: { type: String },
  pincode: { type: String },
  city: { type: String },
  state: { type: String },
  country_id: { type: Number },
  country_name: { type: String },
  tracking_code: { type: String },
  notes: { type: String },
  language: { type: String, required: true },

  foundation_year: { type: String },
  start_cooperation: { type: String },
  no_of_employee: { type: String },
  partner_school_location: { type: String },
  customer_per_year: { type: String },

  currency: { type: String },
  payment_method: { type: String },
  comment_for_student: { type: String },
  tax_number: { type: String },
  invoice: { type: String },
  loa: { type: String },
  notes2: { type: String },

  account_holder: { type: String },
  name_of_bank: { type: String },
  bank_code: { type: String },
  account_number: { type: String },
  swift_bic: { type: String },
  iban: { type: String },
  beneficiary_address: { type: String },

  additonal_course_fee_registration: { type: String },
  additonal_learning_material_standard: { type: String },
  Additional_learning_material_rental: { type: String },
  additional_learning_material_intensive: { type: String },
  additional_learning_intensive_rental: { type: String },
  additional_accommodation_placement_fee: { type: String },
  general_fee_standard_visitor_visa: { type: String },
  general_fee_transportation_fee: { type: String },
  general_fee_pay_instalment: { type: String },
  general_fee_short_term_study_visa: { type: String },

  created_date: { type: Date },
  modified_date: { type: Date },
});

const Agent = mongoose.model("agents", agentSchema);

module.exports = Agent;

// foundation_year  start_cooperation no_of_employee partner_school_location customer_per_year

// currency payment_method comment_for_student tax_number invoice loa notes2

// additonal_course_fee_registration  additonal_learning_material_standard Additional_learning_material_rental
//         additional_learning_material_intensive additional_learning_intensive_rental
//         additional_accommodation_placement_fee general_fee_standard_visitor_visa
//         general_fee_transportation_fee general_fee_pay_instalment general_fee_short_term_study_visa
