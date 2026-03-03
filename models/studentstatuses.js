const mongoose = require('mongoose');

const schema = mongoose.Schema;

const StudentStatusSchema = new schema({
    title: { type: String, required: true },
    school_name: { type: [String] },
   
    
         
    created_date: {
        type: Date,
        default: Date.now,
       
      },
      modified_date: {
        type: Date,
        default: Date.now,
        
      },
});

const StudentStatus= mongoose.model('studentstatuses', StudentStatusSchema);

module.exports = StudentStatus;
