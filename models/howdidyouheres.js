// title_english title_spanish title_portuguese



const mongoose = require('mongoose');

const HowDidYouHereSchema = new mongoose.Schema({
  
   
  school_name: {
    type: String,
    required: true,
  },
  title_english: {
    type: String,
    required: true,
  },
  title_spanish: {
    type: String,
  },
  title_portuguese: {
    type: String,
  },
 
  created_date: {
    type: Date,
    default: Date.now,
  },
  modified_date: {
    type: Date,
    default: Date.now,
  },
});

const HowDidYouHere = mongoose.model('howdidyouheres', HowDidYouHereSchema);

module.exports = HowDidYouHere;
