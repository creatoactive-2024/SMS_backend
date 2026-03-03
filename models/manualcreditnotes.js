const mongoose = require('mongoose');

const schema = mongoose.Schema;

const ManualCreditNotesSchema = new schema({
  subject_credit_note: { type: String, required: true },
   
          
    created_date: {
        type: Date,
        default: Date.now,
      },
      modified_date: {
        type: Date,
        default: Date.now,
      },
});

const ManualCreditNotes= mongoose.model('manualcreditnotes', ManualCreditNotesSchema);

module.exports = ManualCreditNotes;
