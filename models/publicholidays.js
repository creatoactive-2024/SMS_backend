const mongoose = require('mongoose');

const schema = mongoose.Schema;

const PublicHolidaysSchema = new schema({
   
    active: { type: String,  },
    title: { type: String, },
    annually: { type: String, },
    schools: { type: [String],  },
    note: { type: String,},
    date: { type: Date},
          
    created_date: {
        type: Date,
        default: Date.now,
       
      },
      modified_date: {
        type: Date,
        default: Date.now,
       
      },
});

const PublicHolidays= mongoose.model('publicholidays', PublicHolidaysSchema);

module.exports = PublicHolidays;
