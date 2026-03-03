const mongoose = require('mongoose');

const schema = mongoose.Schema;

const CompaniesSchema = new schema({
    name: { type: String, required: true },
    currency: { type: String },
    accounting: { type: String },
    accounting_interface: { type: String },
    automatic_release: { type: Boolean },
    execute_further_processing: { type: Boolean },
    cost_center: { type: String },
    invoice_text_adjustable: { type: Boolean },
    recording_net_invoices: { type: Boolean },
    split_financial_years: { type: Boolean },
    separate_booking_record: { type: String },
    automatic_accounts: { type: String },
    start_financial_year: { type: String },
    switch_all_signs: { type: String },
    credit_invoices_reduction_income: { type: Boolean },
    allocation_courses: { type: String },
    additional_course_fees: { type: String },
    additional_allocation_fees: { type: String },
    allocation_general_fees: { type: String },
    allocation_insurance: { type: String },
    allocation_accommodation: { type: String },
    allocation_cancellation_fees2: { type: String },
    allocation_cancellation_fees: { type: String },
    allocation_per_currency: { type: String },
    accounting_activities: { type: String },
    allocation_per_currency2: { type: String },
                    schools: { type: [String] },     
        services:  { type: String },
    created_date: {
        type: Date,
        default: Date.now,
       
      },
      modified_date: {
        type: Date,
        default: Date.now,
        
      },
});

const Companies= mongoose.model('companies', CompaniesSchema);

module.exports = Companies;
         



  
        
        
        
        
        
        
       