const mongoose = require('mongoose');

const schema = mongoose.Schema;

const ActivitiesSchema = new schema({
    title_english: { type: String, required: true },
    title_portuguese: { type: String },
    title_spanish: { type: String },
    nickname: { type: String },
    display_price: { type: String },
    bookable_without_course: { type: String },
    free_of_charge: { type: String },
    billing: { type: String },
    availability: { type: String },
    courses: {
      type: [String], // Define courses as an array of strings
      required: true
  },
    min_students: { type: String },
    max_students: { type: String },
    school: { type: String },
    provider: { type: String },
    cost_center: { type: String },
    desc_english: { type: String },
    desc_portuguese: { type: String },
    desc_spanish: { type: String },
    class_for_icons: { type: String },

                               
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

const activities= mongoose.model('Activities', ActivitiesSchema);

module.exports = activities;
