// const Counter = require("../../models/counter");

// async function generateStudentId() {
//   const counter = await Counter.findOneAndUpdate(
//     { name: "studentid" },
//     { $inc: { value: 1 } },
//     { new: true, upsert: true }
//   );

//   return `STU-${counter.value.toString().padStart(6, "0")}`;
// }

// module.exports = generateStudentId;




const Counter = require("../../models/counter");

async function generateStudentId() {
  const year = new Date().getFullYear();

  // 👇 unique counter PER YEAR
  const counter = await Counter.findOneAndUpdate(
    { name: `studentid_${year}` },
    { $inc: { value: 1 } },
    { new: true, upsert: true }
  );

  return `STU-${year}-${counter.value.toString().padStart(6, "0")}`;
}

module.exports = generateStudentId;
