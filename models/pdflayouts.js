// name display_html size width height margin_left margin_top horizontal_margin vertical_margin background
// standard_font minimizing_file_size standard_font_size default_char_spacing top right bottom left
// top_first right_first bottom_first left_first

// active_date  active_address  active_subject active_intro active_sign_img  active_sign_text

const mongoose = require("mongoose");

const PdfLayoutSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  display_html: {
    type: String,
  },
  size: {
    type: String,
  },
  width: {
    type: String,
    required: true,
  },
  height: {
    type: String,
    required: true,
  },
  margin_left: {
    type: String,
  },
  margin_top: {
    type: String,
  },
  horizontal_margin: {
    type: String,
  },
  vertical_margin: {
    type: String,
  },
  background: {
    type: String,
  },

  standard_font: {
    type: String,
    required: true,
  },
  minimizing_file_size: {
    type: String,
  },
  standard_font_size: {
    type: String,
  },
  default_char_spacing: {
    type: String,
  },
  top: {
    type: String,
  },
  right: {
    type: String,
  },
  bottom: {
    type: String,
  },
  left: {
    type: String,
  },
  top_first: {
    type: String,
  },
  right_first: {
    type: String,
  },
  bottom_first: {
    type: String,
  },
  left_first: {
    type: String,
  },

  active_date: {
    type: String,
  },
  active_address: {
    type: String,
  },
  active_subject: {
    type: String,
  },
  active_intro: {
    type: String,
  },
  active_sign_img: {
    type: String,
  },
  active_sign_text: {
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

const PdfLayout = mongoose.model("pdflayouts", PdfLayoutSchema);

module.exports = PdfLayout;
