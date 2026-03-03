const mongoose = require('mongoose');

const candidateMedicalSchema = new mongoose.Schema({
  candidate_id: { type: String, required: true },

  disability_affecting_mobility: { type: String,  maxlength: 20 },
  dyslexia: { type: String, maxlength: 20 },
  no_learning_difficulties: { type: String, maxlength: 20 },

  visual_hearing: { type: String,},
  other_specific: { type: String,},
  other_medical_condition: { type: String,},
  learningSupport: { type: String,},
  howDoYouLearnBest: { type: String,},
  extraHelpNeeded: { type: String,},
  studyEnglishReason: { type: String,},
  freeTimeOutsideSchoolWork: { type: String,},
  howMuchTimeHaveOutside: { type: String,},
  other: { type: String,},
  take_any_exam_end_course: { type: String,},
  if_yes_specify: { type: String,},


});

const CandidateMedical = mongoose.model('candidatemedicals', candidateMedicalSchema);

module.exports = CandidateMedical;



// visual_hearing other_specific other_medical_condition
// learningSupport  howDoYouLearnBest extraHelpNeeded studyEnglishReason freeTimeOutsideSchoolWork 
// howMuchTimeHaveOutside other take_any_exam_end_course if_yes_specify