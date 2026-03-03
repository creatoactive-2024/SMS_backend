const mongoose = require('mongoose');

const schema = mongoose.Schema;

const TemplateReceiptTextSchema = new schema({
    name: { type: String, required: true },
    school: { type: [String] },
    receipt_texts: { type: String },
    
    
      
      
    created_date: {
        type: Date,
        default: Date.now,
        required: true,
      },
      modified_date: {
        type: Date,
        default: Date.now,
        required: true,
      },
});

const TemplateReceiptText= mongoose.model('templatereceipttexts', TemplateReceiptTextSchema);

module.exports = TemplateReceiptText;
