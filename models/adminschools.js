// correspondence_language standard_languages passport_expiry_date  visa_expiry_date
// number_format date_format date_format_short export_seperator export_char_coding net_doc_non_agency_address

// price_weekly_course price_individual_lessons price_calculation tax tax_on_pdf standard_payment_term 
// agent_invoice_net_price credit_note_commission additional_fee_charged

// account_holder account_number bank_code name_of_bank address_of_bank iban bic_swift

// start_day_course accommodation_start_date price_accommodation_week price_charged_week price_paid_week 
//       info_matching_overview allow_parallel_assignment critical_attendance min_age_student start_time
//       end_time interval start_time_activity end_time_activity  student_can_book_activity welcome_msg 
//       template_password_email template_sending_cards available_fields display_field_default 
//       use_email_address display_internal_comment default_view_tracking automated_after_holiday transcript_score
//  automatic_error_detection use_classroom_school templete_password_email 


// date_format min_number_of_days number_decimal_spaces link_placement_test link_feedback_form email_address


// currency standard_currency teacher_payment accommodation_payment transfer_payment teacher_payment_per 
// cost_center file_format export_per intended_use


// name nickname logo code address address_addon postal_code city state country time_zone url


const mongoose = require("mongoose");

const AdminSchoolSchema = new mongoose.Schema({
    correspondence_language: {
        type: String,
        // required: true,
      },
      standard_languages: {
        type: String,
        // required: true,
      },
      passport_expiry_date: {
        type: String,
      },
      visa_expiry_date: {
        type: String,
      },
      number_format: {
        type: String,
      },
      date_format: {
        type: String,
        // required: true,
      },
      date_format_short: {
        type: String,
        // required: true,
      },
      export_seperator: {
        type: String,
      },
      export_char_coding: {
        type: String,
      },
      net_doc_non_agency_address: {
        type: String,
      },
      price_weekly_course: {
        type: String,
      },
      price_individual_lessons: {
        type: String,
      },
      price_calculation: {
        type: String,
      },
      tax: {
        type: String,
      },
      tax_on_pdf: {
        type: [String],
      },
      standard_payment_term: {
        type: String,
        // required: true,
      },
      agent_invoice_net_price: {
        type: Boolean,
      },
      credit_note_commission: {
        type: Boolean,
      },
      additional_fee_charged: {
        type: Boolean,
      },
      account_holder: {
        type: String,
      },
      account_number: {
        type: String,
      },
      bank_code: {
        type: String,
      },
      name_of_bank: {
        type: String,
      },
      address_of_bank: {
        type: String,
      },
      iban: {
        type: String,
      },
      bic_swift: {
        type: String,
      },
      start_day_course: {
        type: String,
      },
      accommodation_start_date: {
        type: String,
      },
      price_accommodation_week: {
        type: String,
        // required: true,
      },
      price_charged_week: {
        type: String,
        // required: true,
      },
      price_paid_week: {
        type: String,
        // required: true,
      },
      info_matching_overview: {
        type: String,
      },
      allow_parallel_assignment: {
        type: String,
      },
      critical_attendance: {
        type: String,
        // required: true,
      },
      min_age_student: {
        type: String,
        // required: true,
      },
      start_time: {
        type: String,
        // required: true,
      },
      end_time: {
        type: String,
        // required: true,
      },
      interval: {
        type: String,
        // required: true,
      },
      start_time_activity: {
        type: String,
        // required: true,
      },
      end_time_activity: {
        type: String,
        // required: true,
      },
      student_can_book_activity: {
        type: String,
      },
      welcome_msg: {
        type: String,
      },
      template_password_email: {
        type: String,
      },
      template_sending_cards: {
        type: String,
      },
      available_fields: {
        type: [String],
      },
      display_field_default: {
        type: String,
      },
      use_email_address: {
        type: String,
      },
      display_internal_comment: {
        type: String,
      },
      default_view_tracking: {
        type: String,
      },
      automated_after_holiday: {
        type: String,
      },
      transcript_score: {
        type: String,
      },
      automatic_error_detection: {
        type: String,
      },
      use_classroom_school: {
        type: String,
      },
      templete_password_email: {
        type: String,
      },
      date_format: {
        type: String,
      },
      min_number_of_days: {
        type: String,
      },
      number_decimal_spaces: {
        type: String,
      },
      link_placement_test: {
        type: String,
      },
      link_feedback_form: {
        type: String,
      },
      email_address: {
        type: String,
      },

      currency: {
        type: [String],
        // required: true,
      },
      standard_currency: {
        type: String,
      },
      teacher_payment: {
        type: String,
      },
      accommodation_payment: {
        type: String,
      },
      transfer_payment: {
        type: String,
      },
      teacher_payment_per: {
        type: String,
      },
      cost_center: {
        type: String,
      },
      file_format: {
        type: String,
      },
      export_per: {
        type: String,
      },
      intended_use: {
        type: String,
      },



      name: {
        type: String,
        required: true,
      },
      nickname: {
        type: String,
        required: true,
      },
      logo: {
        type: String,
      },
      code: {
        type: String,
        
      },
      address: {
        type: String,
        
      },
      address_addon: {
        type: String,
        
      },
      postal_code: {
        type: String,
        
      },
      city: {
        type: String,
      },
      state: {
        type: String,
       
      },
      country: {
        type: String,
        required: true,
      },
      time_zone: {
        type: String,
       
      },
      url: {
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

const AdminSchool = mongoose.model("adminschools", AdminSchoolSchema);

module.exports = AdminSchool;
