// const mongoose = require('mongoose');

// // Cache object to store imported models
// const modelCache = {};

// // Function to dynamically import a model
// const getModel = async (modelName) => {
//     if (!modelCache[modelName]) {
//         try {
//             // Import the model if it's not already in the cache
//             const Model = require(`../models/${modelName.toLowerCase()}`);
//             modelCache[modelName] = Model;
//         } catch (error) {
//             throw new Error(`Error importing model: ${modelName}`);
//         }
//     }

//     return modelCache[modelName];
// };

// // Function to handle updating or creating a record
// const createDocument = async (req, res) => {
//     try {
//         const requestData = req.body;

//         if (!Array.isArray(requestData)) {
//             return res.status(400).json({ error: 'Invalid request data. Expecting an array.' });
//         }

//         const responses = [];

//         for (const { collectionName, data } of requestData) {
//             if (!collectionName || !data) {
//                 responses.push({ error: 'Collection name and data are required.' });
//                 continue;
//             }

//             // Retrieve the model based on the collection name
//             const Model = await getModel(collectionName);

//             // Check if the document has an _id field for update
//             if (data._id) {
//                 const updatedDocument = await Model.findByIdAndUpdate(data._id, data, { new: true });

//                 if (!updatedDocument) {
//                     responses.push({ error: `Document not found for collection: ${collectionName}.` });
//                 } else {
//                     responses.push({ message: `Document updated successfully for collection: ${collectionName}.` });
//                 }
//             } else {
//                 // Create a new document if _id is not provided
//                 const newDocument = new Model(data);
//                 await newDocument.save();
//                 responses.push({
//                     message: `Document created successfully for collection: ${collectionName}.`,
//                     data: newDocument, // Include the newly created document's data in the response
//                 });            }
//         }

//         return res.status(200).json(responses);
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ error: 'Internal server error.' });
//     }
// };

// module.exports = { createDocument };





const mongoose = require("mongoose");
const generateStudentId = require("../controllers/hubspotContacts/generateStudentId");


const Building = require("../models/buildings");
const Floor = require("../models/floors");
const CourseCategory = require("../models/coursecategory");
const Course = require("../models/courses");
const CourseLevel = require("../models/courselevels");
const CourseLanguage = require("../models/courselanguages");
const CourseDefaultTime = require("../models/coursedefaulttimes");
const Classroom = require("../models/classrooms");
const Enquiry = require("../models/enquiries");
const Booking = require("../models/bookings");
const Candidate = require("../models/candidates");
const CandidateAddress = require("../models/candidateaddresses");
const CandidateMedical = require("../models/candidatemedicals");
const CandidateBooking = require("../models/candidatebookings");
const Class = require("../models/classes");
const Teacher = require("../models/teachers");
const ColorCode = require("../models/colorcodes");



const TransferLocation = require("../models/transferlocations");
const TransferProvider = require("../models/transferproviders");
const TransferPriceCost = require("../models/transferpricecosts");
const InsuranceProvider = require("../models/insuranceproviders");
const Insurance = require("../models/insurances");
const InsuranceWeek = require("../models/insuranceweeks");
const Activity = require("../models/activities");
const ActivityProvider = require("../models/actvityproviders");
const Company = require("../models/companies");
const TaxRate = require("../models/taxrates");

const TemplateReceiptText = require("../models/templatereceipttexts");
const PaymentMethod = require("../models/paymentmethods");
const TermsOfPayment = require("../models/termsofpayment");
const Agent = require("../models/agents");
const AgentCategory = require("../models/agentcategories");
const AgentGroup = require("../models/agentgroups");
const CommissionCategory = require("../models/commissioncategories");
const AgentList = require("../models/agentlists");
const Sponsor = require("../models/sponsors");
const AddTopic = require("../models/addtopics");
const AddQuestion = require("../models/addquestions");

const AddScale = require("../models/addscales");
const AddQuestionnaire = require("../models/addquestionnaires");
const Complaint = require("../models/complaints");
const Special = require("../models/specials");
const HowDidYouHear = require("../models/howdidyouheres");
const StudentStatus = require("../models/studentstatuses");
const CRMSubject = require("../models/crmsubjects");
const TypeOfContact = require("../models/typeofcontacts");
const ComplaintCategory = require("../models/complaintcategories");
const ManualCreditNote = require("../models/manualcreditnotes");
const Period = require("../models/periods");
const PublicHoliday = require("../models/publicholidays");
const AdditionalFee = require("../models/additionalfees");
const CancellationFee = require("../models/cancellationfees");
const LessonPrice = require("../models/lessonprices");
const WeekCost = require("../models/weekcosts");
const WeekPrice = require("../models/weekprices");
const ReportPage = require("../models/reportpages");
const TailorMadeReport = require("../models/tailormadereports");
const Statistic = require("../models/statistics");
const AgeGroup = require("../models/agegroups");
const OverviewAdmin = require("../models/overviewadmins");
const UserGroup = require("../models/usergroups");
const CategoryAdmin = require("../models/categoryadmins");
const ContactAdmin = require("../models/contactadmins");
const FileUpload = require("../models/fileuploads");
const PdfLayout = require("../models/pdflayouts");
const PdfTemplate = require("../models/pdftemplates");
const EmailHtmlLayout = require("../models/emailhtmllayouts");
const EmailCoopLayout = require("../models/emailcooplayouts");
const Email2Template = require("../models/email2templates");
const SmsTemplate = require("../models/smstemplates");
const AppTemplate = require("../models/apptemplates");
const ContractType = require("../models/contracttypes");
const AdminSchool = require("../models/adminschools");
const InboxList = require("../models/inboxlists");
const NumberRange = require("../models/numberranges");
const SourceAdmin = require("../models/sourceadmins");
const EventControl = require("../models/eventcontrols");
const CategoryForAbsence = require("../models/categoryforabsences");
const VisaType = require("../models/visatypes");
const Font = require("../models/fonts");
const PointOfSale = require("../models/pointofsales");
const CommunicationCategory = require("../models/communicationcategories");
const OnlineForm = require("../models/onlineforms");
const FrontendTranslation = require("../models/frontendtranslations");
const ApiToken = require("../models/apitokens");
const FrontendTemplate = require("../models/frontendtemplates");
const Combination = require("../models/combinations");
const ApiContent = require("../models/apicontents");
const OverarchingCourse = require("../models/overarchingcourses");
const FilterSet = require("../models/filtersets");
const CustomField = require("../models/customfields");
const CustomUploadField = require("../models/customuploadfields");
const DigitalScreen = require("../models/digitalscreens");
const CandidateCourse = require("../models/candidatecourses");
const ComplaintSubCategory = require("../models/complaintsubcategories");
const AdditionalField = require("../models/additionalfields");
const ExchangeRate = require("../models/exchangerates");
const MotherTounge = require("../models/mothertongues");
const FurtherContacts = require("../models/furthercontacts");
const AgencyEmployees = require("../models/agencyemployees");
const AgentPayment = require("../models/agentpayments");
const ManualCreditNote1 = require("../models/manualcreditnotes1");
const BookingCopy = require("../models/bookinghubspotdata");


// Cache object to store imported models
const modelCache = {
        bookinghubspotdata: BookingCopy,

  manualcreditnotes1: ManualCreditNote1,
  agentpayments: AgentPayment,
  agencyemployees: AgencyEmployees,
  furthercontacts: FurtherContacts,
    mothertongues:MotherTounge,
    exchangerates: ExchangeRate,
  buildings: Building,
  floors: Floor,
  coursecategory: CourseCategory,
  courses: Course,
  courselevels: CourseLevel,
  courselanguages: CourseLanguage,
  coursedefaulttimes: CourseDefaultTime,
  classrooms: Classroom,
  enquiries: Enquiry,
  bookings: Booking,
  candidates: Candidate,
  candidateaddresses: CandidateAddress,
  candidatemedicals: CandidateMedical,
  candidatebookings: CandidateBooking,
  classes: Class,
  teachers: Teacher,
  colorcodes: ColorCode,
  complaintsubcategories:ComplaintSubCategory,
  lessonprices : LessonPrice,
  additionalfields: AdditionalField,
  transferlocations: TransferLocation,
  transferproviders: TransferProvider,
  transferpricecosts: TransferPriceCost,
  insuranceproviders: InsuranceProvider,
  insurances: Insurance,
  insuranceweeks: InsuranceWeek,
  activities: Activity,
  actvityproviders: ActivityProvider,
  companies: Company,
  taxrates: TaxRate,
  templatereceipttexts: TemplateReceiptText,
  paymentmethods: PaymentMethod,
  termsofpayment: TermsOfPayment,
  agents: Agent,
  agentcategories: AgentCategory,
  agentgroups: AgentGroup,


  commissioncategories: CommissionCategory,
  agentlists: AgentList,
  sponsors: Sponsor,
  addtopics: AddTopic,
  addquestions: AddQuestion,
  
  addscales: AddScale,
  addquestionnaires: AddQuestionnaire,
  complaints: Complaint,
  specials: Special,
  howdidyouheres: HowDidYouHear,
  studentstatuses: StudentStatus,
  crmsubjects: CRMSubject,
  typeofcontacts: TypeOfContact,
  complaintcategories: ComplaintCategory,
  manualcreditnotes: ManualCreditNote,
  periods: Period,
  publicholidays: PublicHoliday,
  additionalfees: AdditionalFee,
  cancellationfees: CancellationFee,
  lessonPrice: LessonPrice,
  weekcosts: WeekCost,
  weekprices: WeekPrice,
  reportpages: ReportPage,
  tailormadereports: TailorMadeReport,
  statistics: Statistic,
  agegroups: AgeGroup,
  overviewadmins: OverviewAdmin,
  usergroups: UserGroup,
  categoryadmins: CategoryAdmin,
  contactadmins: ContactAdmin,
  fileuploads: FileUpload,
  pdflayouts: PdfLayout,
  pdftemplates: PdfTemplate,
  emailhtmllayouts: EmailHtmlLayout,
  emailcooplayouts: EmailCoopLayout,
  email2templates: Email2Template,
  smstemplates: SmsTemplate,
  apptemplates: AppTemplate,
  contracttypes: ContractType,
  adminschools: AdminSchool,
  inboxlists: InboxList,
  numberranges: NumberRange,
  sourceadmins: SourceAdmin,
  eventcontrols: EventControl,
  categoryforabsences: CategoryForAbsence,
  visatypes: VisaType,
  fonts: Font,
  pointofsales: PointOfSale,
  communicationcategories: CommunicationCategory,
  onlineforms: OnlineForm,
  frontendtranslations: FrontendTranslation,
  apitokens: ApiToken,
  frontendtemplates: FrontendTemplate,
  combinations: Combination,
  apicontents: ApiContent,
  overarchingcourses: OverarchingCourse,
  filtersets: FilterSet,
  customfields: CustomField,
  customuploadfields: CustomUploadField,
  digitalscreens: DigitalScreen,
  
  candidatecourses: CandidateCourse,

  // Add other models to the cache as needed
};

// Function to handle updating or creating a record
const createDocument = async (req, res) => {
  try {
    const requestData = req.body;

    if (!Array.isArray(requestData)) {
      return res
        .status(400)
        .json({ error: "Invalid request data. Expecting an array." });
    }

    const responses = [];

    for (const { collectionName, data } of requestData) {
      if (!collectionName || !data) {
        responses.push({ error: "Collection name and data are required." });
        continue;
      }

      // Retrieve the model from the cache based on the collection name
      const Model = modelCache[collectionName.toLowerCase()];

      if (!Model) {
        return res
          .status(400)
          .json({ error: `Model not supported: ${collectionName}` });
      }

      // Check if the document has an _id field for update
      if (data._id) {
        const updatedDocument = await Model.findByIdAndUpdate(data._id, data, {
          new: true,
        });

        if (!updatedDocument) {
          responses.push({
            error: `Document not found for collection: ${collectionName}.`,
          });
        } else {
          responses.push({
            message: `Document updated successfully for collection: ${collectionName}.`,
          });
        }
      } else {

         // ✅ ONLY CREATE LOGIC HERE

  if (
    !data._id &&
    !data.studentid &&
    ["bookinghubspotdata", "bookings"].includes(collectionName.toLowerCase())
  ) {
    data.studentid = await generateStudentId();
  }

  
        // Create a new document if _id is not provided
        const newDocument = new Model(data);
        await newDocument.save();
        responses.push({
          message: `Document created successfully for collection: ${collectionName}.`,
          data: newDocument, // Include the newly created document's data in the response
        });
      }
    }

    return res.status(200).json(responses);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

module.exports = { createDocument };
