// controllers/classController.js

const Package = require('../../models/classpackage');
const Instance = require('../../models/classinstance');
const Week = require('../../models/weekcourse');

const Teacher = require('../../models/teachers');
const Room = require('../../models/classrooms');
const Course = require('../../models/courses');
const Booking  = require("../../models/bookinghubspotdata");
const Classroom = require("../../models/classrooms");


const ClassPackage = require('../../models/classpackage');
const moment = require("moment");

// weekday → index
const dayMap = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6
};


// ----------------------------------------------------
// CREATE CLASS + EXPLODE INSTANCES (FIXED COMPLETELY)
// ----------------------------------------------------
// exports.addClass = async (req, res) => {
//   try {
//     console.log(">>> BODY:", req.body);

//     const {
//       class_name,
//       course_list,
//       totalWeeks,
//       startWeek,
//       level,
//       blocks,
//       createdBy
//     } = req.body;

//     // ------------------------
//     // VALIDATION
//     // ------------------------
//     if (!class_name || !totalWeeks || !startWeek || !blocks?.length)
//       return res.status(400).json({
//         msg: "Missing required fields",
//         required: ["class_name", "totalWeeks", "startWeek", "blocks"]
//       });

//     // ------------------------
//     // COURSE VALIDATION (FIXED)
//     // ------------------------

//     // Normalize helper
//     function normalize(str) {
//       return str?.normalize("NFKC").trim().toLowerCase();
//     }

//     // Fetch all courses from DB
//     const allCourses = await Course.find().lean();

//     // Get normalized list of DB course names
//     const dbTitles = allCourses.map(c => normalize(c.title_english));

//     // Normalize incoming course_list
//     const incoming = course_list.map(c => normalize(c));

//     // Validate each course
//     for (const c of incoming) {
//       if (!dbTitles.includes(c)) {
//         return res.status(400).json({ msg: `Invalid course in list: ${c}` });
//       }
//     }

//     // ------------------------
//     // CREATE MAIN PACKAGE
//     // ------------------------
//     const pkg = await Package.create({
//       class_name,
//       course_list,
//       totalWeeks,
//       startWeek,
//       level,
//       blocks,
//       createdBy
//     });

//     // ------------------------
//     // EXPLODE INTO INSTANCES
//     // ------------------------
//     const instances = [];

//     for (let w = 0; w < totalWeeks; w++) {
//       const globalWeek = startWeek + w;

//       const weekDoc = await Week.findOne({ weekNumber: globalWeek }).lean();
//       if (!weekDoc)
//         throw new Error(`Week ${globalWeek} not found in week table`);

//       for (const blk of blocks) {
//         for (const wd of blk.weekdays) {

//           const realDate = new Date(weekDoc.startDate);
//           realDate.setDate(realDate.getDate() + dayMap[wd]);

//           let startTime, endTime;
//           if (blk.schedule === "Individual") {
//             startTime = blk.from;
//             endTime = blk.end;
//           } else {
//             const [s, e] = blk.schedule.split("-").map(t => t.trim());
//             startTime = s;
//             endTime = e;
//           }

//           instances.push({
//             packageId: pkg._id,
//             weekNumber: w + 1,
//             globalWeek,
//             weekday: wd,
//             realDate,
//             startTime,
//             endTime,
//             teacher: blk.teacher,
//             room: blk.classrooms
//           });
//         }
//       }
//     }

//     await Instance.insertMany(instances);

//     res.json({
//       msg: "Class created successfully",
//       packageId: pkg._id,
//       totalInstances: instances.length
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ msg: err.message });
//   }
// };

function isTimeOverlap(startA, endA, startB, endB) {
  const toMin = t => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };
  return Math.max(toMin(startA), toMin(startB)) <
         Math.min(toMin(endA), toMin(endB));
}

// exports.addClass = async (req, res) => {
//   try {
//     const {
//       packageId,
//       weekNumber,          // ✅ GLOBAL WEEK
//       weekStartDate,       // ✅ REQUIRED
//       weekEndDate,         // ✅ REQUIRED
//       blocks,

//       // create-only
//       class_name,
//       course_list,
//       totalWeeks,
//       startWeek,
//       level,
//       createdBy
//     } = req.body;

//     // ====================================================
//     // CASE 1: UPDATE ONE GLOBAL WEEK
//     // ====================================================
//     if (packageId && weekNumber && weekStartDate && blocks?.length) {

//       const globalWeek = Number(weekNumber);

//       const pkg = await Package.findById(packageId);
//       if (!pkg) {
//         return res.status(404).json({ msg: "Package not found" });
//       }

//       // 🔹 class-relative week (for consistency)
//       const classWeek = globalWeek - Number(pkg.startWeek) + 1;

//       if (classWeek < 1 || classWeek > pkg.totalWeeks) {
//         return res.status(400).json({
//           msg: `Week ${globalWeek} outside class duration`
//         });
//       }

//       const blk = blocks[0];
//       const newWeekdays = blk.weekdays;

//       let startTime, endTime;
//       if (blk.isIndividual) {
//         startTime = blk.from;
//         endTime = blk.end;
//       } else {
//         [startTime, endTime] = blk.schedule.split("-").map(t => t.trim());
//       }

//       const baseDate = new Date(weekStartDate);

//       // 🔹 Existing instances for this week
//       const existing = await Instance.find({
//         packageId,
//         globalWeek
//       }).lean();

//       const existingWeekdays = existing.map(i => i.weekday);
      

//       // 1️⃣ DELETE removed weekdays
//       await Instance.deleteMany({
//         packageId,
//         globalWeek,
//         weekday: { $nin: newWeekdays }
//       });

//       // 2️⃣ UPDATE existing weekdays
//       await Instance.updateMany(
//         {
//           packageId,
//           globalWeek,
//           weekday: { $in: newWeekdays }
//         },
//         {
//           $set: {
//             room: blk.classrooms,
//             teacher: blk.teacher,
//             startTime,
//             endTime,
//             status: "scheduled"
//           }
//         }
//       );

//       // 3️⃣ INSERT missing weekdays
//       const toInsert = [];

//       for (const wd of newWeekdays) {
//         if (!existingWeekdays.includes(wd)) {

//           const realDate = new Date(baseDate);
//           realDate.setDate(realDate.getDate() + dayMap[wd]);

//           toInsert.push({
//             packageId,
//             weekNumber: classWeek,
//             globalWeek,
//             weekday: wd,
//             realDate,
//             startTime,
//             endTime,
//             teacher: blk.teacher,
//             room: blk.classrooms,
//             status: "scheduled"
//           });
//         }
//       }

//       if (toInsert.length) {
//         await Instance.insertMany(toInsert);
//       }

//       return res.json({
//         msg: `Class week ${globalWeek} updated`,
//         removed: existingWeekdays.filter(d => !newWeekdays.includes(d)),
//         added: toInsert.map(i => i.weekday),
//         active: newWeekdays
//       });
//     }

//     // ====================================================
//     // CASE 2: CREATE NEW CLASS
//     // ====================================================
//     if (!class_name || !totalWeeks || !startWeek || !blocks?.length || !weekStartDate) {
//       return res.status(400).json({
//         msg: "Missing required fields"
//       });
//     }

//     // ------------------------
//     // CREATE PACKAGE
//     // ------------------------
//     const pkg = await Package.create({
//       class_name,
//       course_list,
//       totalWeeks: Number(totalWeeks),
//       startWeek: Number(startWeek),
//       level,
//       blocks,
//       createdBy
//     });

//     // ------------------------
//     // CREATE INSTANCES
//     // ------------------------
//     const instances = [];
//     const startDate = new Date(weekStartDate);

//     for (let i = 0; i < Number(totalWeeks); i++) {

//       const globalWeek = Number(startWeek) + i;
//       const classWeek = i + 1;

//       for (const blk of blocks) {
//         for (const wd of blk.weekdays) {

//           const realDate = new Date(startDate);
//           realDate.setDate(realDate.getDate() + (i * 7) + dayMap[wd]);

//           let startTime, endTime;
//           if (blk.isIndividual) {
//             startTime = blk.from;
//             endTime = blk.end;
//           } else {
//             [startTime, endTime] = blk.schedule.split("-").map(t => t.trim());
//           }

//           instances.push({
//             packageId: pkg._id,
//             weekNumber: classWeek,
//             globalWeek,
//             weekday: wd,
//             realDate,
//             startTime,
//             endTime,
//             teacher: blk.teacher,
//             room: blk.classrooms,
//             status: "scheduled"
//           });
//         }
//       }
//     }

//     await Instance.insertMany(instances);

//     return res.json({
//       msg: "Class created successfully",
//       packageId: pkg._id,
//       totalInstances: instances.length
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ msg: err.message });
//   }
// };



exports.addClass = async (req, res) => {
  try {
    const {
      packageId,
      weekNumber,          // GLOBAL WEEK
      weekStartDate,
      blocks,

      // create-only
      class_name,
      course_list,
      totalWeeks,
      startWeek,
      level,
      createdBy
    } = req.body;

    // ====================================================
    // CASE 1: UPDATE ONE GLOBAL WEEK
    // ====================================================
    if (packageId && weekNumber && weekStartDate && blocks?.length) {

      const globalWeek = Number(weekNumber);

      const pkg = await Package.findById(packageId);
      if (!pkg) {
        return res.status(404).json({ msg: "Package not found" });
      }

      const classWeek = globalWeek - Number(pkg.startWeek) + 1;
      if (classWeek < 1 || classWeek > pkg.totalWeeks) {
        return res.status(400).json({
          msg: `Week ${globalWeek} outside class duration`
        });
      }

      const blk = blocks[0];
      const newWeekdays = blk.weekdays;

      let startTime, endTime;
      if (blk.isIndividual) {
        startTime = blk.from;
        endTime = blk.end;
      } else {
        [startTime, endTime] = blk.schedule.split("-").map(t => t.trim());
      }

      const baseDate = new Date(weekStartDate);

      // --------------------------------------------------
      // 🔹 FETCH EXISTING INSTANCES
      // --------------------------------------------------
      const existing = await Instance.find({
        packageId,
        globalWeek
      }).lean();

      const existingByDay = {};
      for (const inst of existing) {
        existingByDay[inst.weekday] = inst;
      }

      // --------------------------------------------------
      // 🔹 DETERMINE WHICH DAYS NEED VALIDATION
      // --------------------------------------------------
      const weekdaysToValidate = [];

      for (const wd of newWeekdays) {
        const old = existingByDay[wd];

        // new weekday
        if (!old) {
          weekdaysToValidate.push(wd);
          continue;
        }

        // changed data
        if (
          old.room !== blk.classrooms ||
          String(old.teacher) !== String(blk.teacher) ||
          old.startTime !== startTime ||
          old.endTime !== endTime
        ) {
          weekdaysToValidate.push(wd);
        }
      }

      // --------------------------------------------------
      // ✅ VALIDATION (ONLY FOR CHANGED / NEW DAYS)
      // --------------------------------------------------
      for (const wd of weekdaysToValidate) {

        const conflicts = await Instance.find({
          globalWeek,
          weekday: wd,
          packageId: { $ne: packageId }
        }).lean();

        for (const ex of conflicts) {

          if (
            ex.room === blk.classrooms &&
            isTimeOverlap(startTime, endTime, ex.startTime, ex.endTime)
          ) {
            return res.status(400).json({
              msg: `Room conflict in ${ex.room} on ${wd} (${startTime}-${endTime})`
            });
          }

          if (
            String(ex.teacher) === String(blk.teacher) &&
            isTimeOverlap(startTime, endTime, ex.startTime, ex.endTime)
          ) {
            return res.status(400).json({
              msg: `Teacher conflict on ${wd} (${startTime}-${endTime})`
            });
          }
        }
      }

      // --------------------------------------------------
      // 🔹 DELETE REMOVED DAYS
      // --------------------------------------------------
      await Instance.deleteMany({
        packageId,
        globalWeek,
        weekday: { $nin: newWeekdays }
      });

      // --------------------------------------------------
      // 🔹 UPDATE EXISTING DAYS
      // --------------------------------------------------
      await Instance.updateMany(
        {
          packageId,
          globalWeek,
          weekday: { $in: newWeekdays }
        },
        {
          $set: {
            room: blk.classrooms,
            teacher: blk.teacher,
            startTime,
            endTime,
            status: "scheduled"
          }
        }
      );

      // --------------------------------------------------
      // 🔹 INSERT NEW DAYS
      // --------------------------------------------------
      const toInsert = [];

      for (const wd of newWeekdays) {
        if (!existingByDay[wd]) {

          const realDate = new Date(baseDate);
          realDate.setDate(realDate.getDate() + dayMap[wd]);

          toInsert.push({
            packageId,
            weekNumber: classWeek,
            globalWeek,
            weekday: wd,
            realDate,
            startTime,
            endTime,
            teacher: blk.teacher,
            room: blk.classrooms,
            status: "scheduled"
          });
        }
      }

      if (toInsert.length) {
        await Instance.insertMany(toInsert);
      }

      return res.json({
        msg: `Class week ${globalWeek} updated`,
        validatedDays: weekdaysToValidate,
        added: toInsert.map(i => i.weekday),
        active: newWeekdays
      });
    }

    // ====================================================
    // CASE 2: CREATE NEW CLASS
    // ====================================================
    if (!class_name || !totalWeeks || !startWeek || !blocks?.length || !weekStartDate) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const pkg = await Package.create({
      class_name,
      course_list,
      totalWeeks: Number(totalWeeks),
      startWeek: Number(startWeek),
      level,
      blocks,
      createdBy
    });

    const instances = [];
    const startDate = new Date(weekStartDate);

    for (let i = 0; i < Number(totalWeeks); i++) {
      const globalWeek = Number(startWeek) + i;
      const classWeek = i + 1;

      for (const blk of blocks) {
        for (const wd of blk.weekdays) {

          const realDate = new Date(startDate);
          realDate.setDate(realDate.getDate() + (i * 7) + dayMap[wd]);

          let startTime, endTime;
          if (blk.isIndividual) {
            startTime = blk.from;
            endTime = blk.end;
          } else {
            [startTime, endTime] = blk.schedule.split("-").map(t => t.trim());
          }

          instances.push({
            packageId: pkg._id,
            weekNumber: classWeek,
            globalWeek,
            weekday: wd,
            realDate,
            startTime,
            endTime,
            teacher: blk.teacher,
            room: blk.classrooms,
            status: "scheduled"
          });
        }
      }
    }

    await Instance.insertMany(instances);

    return res.json({
      msg: "Class created successfully",
      packageId: pkg._id,
      totalInstances: instances.length
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: err.message });
  }
};





exports.getCurrentWeekSchedule = async (req, res) => {
  try {
    const today = new Date();

    const gw = await Week.findOne({
      startDate: { $lte: today },
      endDate: { $gte: today }
    });

    if (!gw)
      return res.status(404).json({ msg: "Outside academic year" });

    const data = await Instance.find({
      globalWeek: gw.weekNumber,
      status: "scheduled"
    })
      .populate("packageId", "class_name")
      .populate("teacher", "name email");

    data.forEach(d => {
      d.badge = `Week ${gw.weekNumber} (${d.weekNumber})`;
    });

    res.json(data);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};




//get all class instances list to show in table

// exports.getWeekSchedule = async (req, res) => {
//   try {
//     const gw = Number(req.params.gw);

//     const start = new Date(req.query.start);
//     const end = new Date(req.query.end);

//     end.setHours(23, 59, 59, 999);

//     const data = await Instance.find({
//       globalWeek: gw,
//       realDate: { $gte: start, $lte: end },
//       status: "scheduled"
//     })
//       .populate("packageId")
//       .populate("teacher")
//       .populate({
//         path: "packageId",
//         populate: {
//           path: "blocks.teacher",
//           model: "Teacher"
//         }
//       })
//       .lean();

//     data.forEach(d => {
//       d.badge = `Week ${gw} (${d.weekNumber})`;

//       // ADD ONLY THIS LINE
//       d.studentCount = Array.isArray(d.students) ? d.students.length : 0;
//     });

//     res.json(data);

//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };

exports.getWeekSchedule = async (req, res) => {
  try {
    const gw = Number(req.params.gw);

    const start = new Date(req.query.start);
    const end = new Date(req.query.end);
    end.setHours(23, 59, 59, 999);

    const data = await Instance.find({
      globalWeek: gw,
      realDate: { $gte: start, $lte: end },
      status: "scheduled"
    })
      .populate("packageId")
      .populate("teacher")
      .populate({
        path: "packageId",
        populate: {
          path: "blocks.teacher",
          model: "Teacher"
        }
      })
      .lean();

    /* -----------------------------------
       Fetch classrooms ONCE
    ----------------------------------- */
    const classrooms = await Classroom.find(
      {},
      { title: 1, class_max_students: 1 }
    ).lean();

    const classroomMap = {};
    classrooms.forEach(c => {
      classroomMap[c.title] = c.class_max_students;
    });

    /* -----------------------------------
       Enrich response (NO logic change)
    ----------------------------------- */
    data.forEach(d => {
      d.badge = `Week ${gw} (${d.weekNumber})`;

      d.studentCount = Array.isArray(d.students)
        ? d.students.length
        : 0;

      // 1️⃣ Root-level room capacity
      d.roomCapacity = classroomMap[d.room] || null;

      // 2️⃣ ALSO attach capacity inside packageId.blocks[].classrooms
      if (d.packageId?.blocks?.length) {
        d.packageId.blocks.forEach(block => {
          if (block.classrooms) {
            block.roomCapacity =
              classroomMap[block.classrooms] || null;
          }
        });
      }
    });

    res.json(data);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};






function extractWeekParams(weekText) {
  const [weekLabel, dateRange] = weekText.split(",");
  const globalWeek = Number(weekLabel.replace("Week", "").trim());

  const [start, end] = dateRange.trim().split(" - ");
  const startDate = moment(start, "DD.MM.YYYY").startOf("day").toDate();
  const endDate = moment(end, "DD.MM.YYYY").endOf("day").toDate();

  return { globalWeek, startDate, endDate };
}


// exports.getWeeklyClassSummary = async (req, res) => {
//   try {
//     const weekString = req.query.week; 
//     if (!weekString) return res.status(400).json({ msg: "Week missing" });

//     // Example format: "Week 3, 08.12.2025 - 14.12.2025"
//     const parts = weekString.split(",")[1].trim();
//     const [start, end] = parts.split(" - ").map(d => d.trim());
//     const startDate = moment(start, "DD.MM.YYYY").startOf("day").toDate();
//     const endDate = moment(end, "DD.MM.YYYY").endOf("day").toDate();

//     const targetWeek = parseInt(weekString.split(" ")[1]); // Week number before comma

//     // ⚡ Get unique packages that have instances in this global week range
//     const instanceData = await Instance.find({
//       globalWeek: targetWeek,
//       realDate: { $gte: startDate, $lte: endDate },
//       status: "scheduled",
//     });

//     const packageIds = [...new Set(instanceData.map(i => i.packageId.toString()))];

//     const responseData = [];

//     for (const pkgId of packageIds) {
//       const pkg = await ClassPackage.findById(pkgId);

//       const pkgInstances = instanceData.filter(i => i.packageId.toString() === pkgId);

//       const weekdays = [...new Set(pkgInstances.map(i => i.weekday))].join(", ");
//       const classrooms = [...new Set(pkgInstances.map(i => i.room))].join(", ");

//       const teacherIds = [...new Set(pkgInstances.map(i => i.teacher))];
//       const teacherNames = await Teacher.find({ _id: { $in: teacherIds } });

//       const teacherList = teacherNames
//         .map(t => `${t.first_name || ""} ${t.last_name || ""}`.trim())
//         .join(", ");

//       const firstDate = moment(pkgInstances[0].realDate);
//       const lastWeekStart = moment(firstDate).add(pkg.totalWeeks - 1, "weeks");
//       const lastWeekEnd = moment(lastWeekStart).endOf("week");

//       responseData.push({
//         _id: pkgId,
//         class_name: pkg.class_name,
//         course_list: pkg.course_list,
//         weekdays,
//         start_date: pkgInstances[0].realDate,
//         weeks: pkg.totalWeeks,
//         last_week_start: lastWeekStart.toDate(),
//         last_week_end: lastWeekEnd.toDate(),
//         teacher: teacherList,
//         classrooms,
//         colour: pkg.colour || "",
//         course_language: pkg.course_language || "",
//       });
//     }

//     res.json(responseData);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ msg: err.message });
//   }
// };




exports.getWeeklyClassSummary = async (req, res) => {
  try {
    const weekString = req.query.week; 
    const search = (req.query.search || "").toLowerCase();

    if (!weekString) return res.status(400).json({ msg: "Week missing" });

    const parts = weekString.split(",")[1].trim();
    const [start, end] = parts.split(" - ").map(d => d.trim());
    const startDate = moment(start, "DD.MM.YYYY").startOf("day").toDate();
    const endDate = moment(end, "DD.MM.YYYY").endOf("day").toDate();

    const targetWeek = parseInt(weekString.split(" ")[1]);

    const instanceData = await Instance.find({
      globalWeek: targetWeek,
      realDate: { $gte: startDate, $lte: endDate },
      status: "scheduled",
    });

    const packageIds = [...new Set(instanceData.map(i => i.packageId.toString()))];

    const responseData = [];

    for (const pkgId of packageIds) {
      const pkg = await ClassPackage.findById(pkgId);
      const pkgInstances = instanceData.filter(i => i.packageId.toString() === pkgId);

      const weekdays = [...new Set(pkgInstances.map(i => i.weekday))].join(", ");
      const classrooms = [...new Set(pkgInstances.map(i => i.room))].join(", ");

      const teacherIds = [...new Set(pkgInstances.map(i => i.teacher))];
      const teacherNames = await Teacher.find({ _id: { $in: teacherIds } });

      const teacherList = teacherNames
        .map(t => `${t.first_name || ""} ${t.last_name || ""}`.trim())
        .join(", ");

      const firstDate = moment(pkgInstances[0].realDate);
      const lastWeekStart = moment(firstDate).add(pkg.totalWeeks - 1, "weeks");
      const lastWeekEnd = moment(lastWeekStart).endOf("week");

      responseData.push({
        _id: pkgId,
        class_name: pkg.class_name,
        course_list: pkg.course_list,
        weekdays,
        start_date: pkgInstances[0].realDate,
        weeks: pkg.totalWeeks,
        last_week_start: lastWeekStart.toDate(),
        last_week_end: lastWeekEnd.toDate(),
        teacher: teacherList,
        classrooms,
        colour: pkg.colour || "",
        course_language: pkg.course_language || "",
      });
    }

    // ⭐ Apply search filter
    const filtered = responseData.filter(item =>
      item.class_name.toLowerCase().includes(search) ||
      item.teacher.toLowerCase().includes(search) ||
      item.classrooms.toLowerCase().includes(search) ||
      item.weekdays.toLowerCase().includes(search) ||
      item.course_language.toLowerCase().includes(search)
    );

    res.json(filtered);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};






//get class details as per week.
// exports.getClassPackageWeekDetails = async (req, res) => {
//   try {
//     const { id } = req.params; // classpackage _id
//     const { weekNumber, start, end } = req.query;

//     if (!id || !weekNumber || !start || !end) {
//       return res.status(400).json({ msg: "Missing required fields" });
//     }

//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     endDate.setHours(23, 59, 59, 999);

//     // 1️⃣ Fetch classpackage details
//     const classPackage = await ClassPackage.findById(id)
//       .populate("blocks.teacher", "first_name last_name email")
//       .lean();

//     if (!classPackage) return res.status(404).json({ msg: "Class not found" });

//     // 2️⃣ Fetch related instances
//     const instances = await Instance.find({
//       packageId: id,
//       weekNumber: Number(weekNumber),
//       realDate: { $gte: startDate, $lte: endDate },
//       status: "scheduled"
//     })
//       .populate("teacher", "first_name last_name email")
//       .lean();

//     return res.json({
//       status: "success",
//       classPackage,
//       instances
//     });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ msg: err.message });
//   }
// };


//get class details as per week.
exports.getClassPackageWeekDetails = async (req, res) => {
  try {
    const { id } = req.params; // classpackage _id
    const { weekNumber, start, end } = req.query;

    if (!id || !weekNumber || !start || !end) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const startDate = new Date(start);
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);

    // 1️⃣ Fetch classpackage details
    const classPackage = await ClassPackage.findById(id)
      .populate("blocks.teacher", "first_name last_name email")
      .lean();

    if (!classPackage) return res.status(404).json({ msg: "Class not found" });

    // 2️⃣ Fetch related instances
    const instances = await Instance.find({
      packageId: id,
      weekNumber: Number(weekNumber),
      realDate: { $gte: startDate, $lte: endDate },
      status: "scheduled"
    })
      .populate("teacher", "first_name last_name email")
      .lean();

    // 3️⃣ Merge blocks & overridden instance values
    const mergedBlocks = classPackage.blocks.map(block => {
      const weekday = block.weekdays[0]; // [ "Monday" ]
      const relatedInstance = instances.find(i => i.weekday === weekday);

      return {
        ...block,
        instanceId: relatedInstance?._id || null,
        room: relatedInstance?.room || block.classrooms,
        teacher: relatedInstance?.teacher || block.teacher,
        schedule: relatedInstance
          ? `${relatedInstance.startTime} - ${relatedInstance.endTime}`
          : block.schedule,
        startTime: relatedInstance?.startTime || null,
        endTime: relatedInstance?.endTime || null,
        realDate: relatedInstance?.realDate || null,
        status: relatedInstance?.status || "scheduled"
      };
    });

    // 4️⃣ Send response
    return res.json({
      status: "success",
      classPackage: {
        ...classPackage,
        blocks: mergedBlocks
      },
      instances
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: err.message });
  }
};





//update the class by adding students
// exports.assignStudentToClass = async (req, res) => {
//   try {
//     const {
//       studentId,
//       weekday,
//       room,
//       time,
//       classStartDate,
//       classEndDate,
//       applyFullWeek,
//       paymentScheme,
//       classId     // packageId
//     } = req.body;

//     const start = moment(classStartDate, "DD.MM.YYYY").startOf("day");
//     const end = moment(classEndDate, "DD.MM.YYYY").endOf("day");

//     let instancesToUpdate = [];

//     if (applyFullWeek === false) {
//       // Assign only to the instance of that weekday between the dates
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         weekday: weekday,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       });
//     } else {
//       // Full week — get all instances for that week range of this package
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       });
//     }

//     if (!instancesToUpdate.length) {
//       return res.status(404).json({
//         message: "No matching class instances found."
//       });
//     }

//     for (const inst of instancesToUpdate) {
//       const alreadyAdded = inst.students.some(
//         s => String(s.studentId) === String(studentId)
//       );

//       if (!alreadyAdded) {
//         inst.students.push({
//           studentId,
//           paymentScheme,
//           room,
//           weekday,
//           time
//         });
//         await inst.save();
//       }
//     }

//     return res.json({
//       success: true,
//       message: "Student assigned successfully.",
//       updatedInstances: instancesToUpdate.length
//     });

//   } catch (err) {
//     console.error("ASSIGN ERROR:", err);
//     return res.status(500).json({
//       message: "Internal server error",
//       error: err.message
//     });
//   }
// };

//last correct code
// exports.assignStudentToClass = async (req, res) => {
//   try {
//     const {
//       studentId,
//       weekday,
//       room,
//       time,
//       classStartDate,
//       classEndDate,
//       applyFullWeek,
//       paymentScheme,
//       classId
//     } = req.body;

//     const start = moment(classStartDate, "DD.MM.YYYY").startOf("day");
//     const end = moment(classEndDate, "DD.MM.YYYY").endOf("day");

//     let instancesToUpdate = [];

//     if (applyFullWeek === false) {
//       // Assign only selected weekday
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         weekday: weekday,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       });
//     } else {
//       // Assign to entire week
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       });
//     }

//     if (!instancesToUpdate.length) {
//       return res.status(404).json({
//         message: "No matching class instances found."
//       });
//     }

//     // -------------------------------------------------
//     // NEW VALIDATION – DO NOT CHANGE ANYTHING ELSE
//     // If full week → check if student already exists anywhere in week
//     if (applyFullWeek === true) {
//       const existsAnywhere = instancesToUpdate.some(inst =>
//         inst.students.some(s => String(s.studentId) === String(studentId))
//       );

//       if (existsAnywhere) {
//         return res.status(400).json({
//           success: false,
//           message: "Student is already added in one or more days of this week."
//         });
//       }
//     }

//     // If single day → check if already exists for that day
//     if (applyFullWeek === false) {
//       const dayInstance = instancesToUpdate[0]; // only one weekday instance
//       const alreadyAdded = dayInstance.students.some(
//         s => String(s.studentId) === String(studentId)
//       );

//       if (alreadyAdded) {
//         return res.status(400).json({
//           success: false,
//           message: "Student is already assigned for this weekday."
//         });
//       }
//     }
//     // -------------------------------------------------

//     // Save student in all required instances
//     for (const inst of instancesToUpdate) {
//       inst.students.push({
//         studentId,
//         paymentScheme,
//         room,
//         weekday,
//         time
//       });
//       await inst.save();
//     }

//     return res.json({
//       success: true,
//       message: "Student assigned successfully.",
//       updatedInstances: instancesToUpdate.length
//     });

//   } catch (err) {
//     return res.status(500).json({
//       message: "Internal server error",
//       error: err.message
//     });
//   }
// };


// exports.assignStudentToClass = async (req, res) => {
//   try {
//     const {
//       studentId,
//       weekday,
//       room,
//       time,
//       classStartDate,
//       classEndDate,
//       applyFullWeek,
//       paymentScheme,
//       classId
//     } = req.body;

//     const start = moment(classStartDate, "DD.MM.YYYY").startOf("day");
//     const end = moment(classEndDate, "DD.MM.YYYY").endOf("day");

//     // -------------------------------------------------
//     // ✅ FETCH STUDENT (BookingHubspotData)
//     const student = await Booking.findById(studentId).lean();

//     if (!student) {
//       return res.status(404).json({
//         success: false,
//         message: "Student not found."
//       });
//     }

//     const studentCourse = student.course;
//     const studentWeeks = student.no_of_weeks;
//     const studentStartDate = student.course_from_date;

//     if (!studentCourse) {
//       return res.status(400).json({
//         success: false,
//         message: "Student course is missing."
//       });
//     }
//     // -------------------------------------------------

//     let instancesToUpdate = [];

//     if (applyFullWeek === false) {
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         weekday: weekday,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       }).populate("packageId");
//     } else {
//       instancesToUpdate = await Instance.find({
//         packageId: classId,
//         realDate: { $gte: start.toDate(), $lte: end.toDate() }
//       }).populate("packageId");
//     }

//     if (!instancesToUpdate.length) {
//       return res.status(404).json({
//         message: "No matching class instances found."
//       });
//     }

//     // -------------------------------------------------
//     // ✅ COURSE MATCH VALIDATION (CORRECTED)

//     const classPackage = instancesToUpdate[0].packageId;

//     if (!classPackage) {
//       return res.status(400).json({
//         success: false,
//         message: "Class package not found."
//       });
//     }

//     const classCourseList = classPackage.course_list || [];

//     if (!Array.isArray(classCourseList) || classCourseList.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Class course list is empty."
//       });
//     }

//     const isCourseMatched = classCourseList.includes(studentCourse);

//     if (!isCourseMatched) {
//       return res.status(400).json({
//         success: false,
//         message: "Student course does not match class course."
//       });
//     }
//     // -------------------------------------------------

//     // -------------------------------------------------
//     // EXISTING VALIDATION – DO NOT CHANGE
//     if (applyFullWeek === true) {
//       const existsAnywhere = instancesToUpdate.some(inst =>
//         inst.students.some(s => String(s.studentId) === String(studentId))
//       );

//       if (existsAnywhere) {
//         return res.status(400).json({
//           success: false,
//           message: "Student is already added in one or more days of this week."
//         });
//       }
//     }

//     if (applyFullWeek === false) {
//       const dayInstance = instancesToUpdate[0];
//       const alreadyAdded = dayInstance.students.some(
//         s => String(s.studentId) === String(studentId)
//       );

//       if (alreadyAdded) {
//         return res.status(400).json({
//           success: false,
//           message: "Student is already assigned for this weekday."
//         });
//       }
//     }
//     // -------------------------------------------------

//     // -------------------------------------------------
//     // SAVE STUDENT
//     for (const inst of instancesToUpdate) {
//       inst.students.push({
//         studentId,
//         paymentScheme,
//         room,
//         weekday,
//         time,
//         joinedDate: new Date()
//       });
//       await inst.save();
//     }
//     // -------------------------------------------------
// // UPDATE BOOKING HUBSPOT DATA
// await Booking.findByIdAndUpdate(
//   studentId,
//   { $set: { classed: true } },
//   { new: true }
// );

//     return res.json({
//       success: true,
//       message: "Student assigned successfully.",
//       updatedInstances: instancesToUpdate.length
//     });

//   } catch (err) {
//     return res.status(500).json({
//       message: "Internal server error",
//       error: err.message
//     });
//   }
// };



exports.assignStudentToClass = async (req, res) => {
  try {
    const {
      studentId,
      weekday,
      room,
      time,
      classStartDate,
      classEndDate,
      applyFullWeek,
      paymentScheme,
      classId
    } = req.body;

    const weekStart = moment(classStartDate, "DD.MM.YYYY").startOf("day");
    const weekEnd = moment(classEndDate, "DD.MM.YYYY").endOf("day");

    // -------------------------------------------------
    // FETCH STUDENT
    const student = await Booking.findById(studentId).lean();

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found."
      });
    }

    const studentCourse = student.course;
    const studentWeeks = student.no_of_weeks;
    const studentStartDate = student.course_from_date;

    if (!studentCourse) {
      return res.status(400).json({
        success: false,
        message: "Student course is missing."
      });
    }
    // -------------------------------------------------

    let instancesToUpdate = [];

    // -------------------------------------------------
    // DATE RANGE DECISION (MAIN FIX)
    let rangeStart;
    let rangeEnd;

    if (applyFullWeek === true) {
      // ADD FOR FULL ENROLLED WEEKS
      rangeStart = moment(studentStartDate).startOf("day");
      rangeEnd = moment(studentStartDate)
        .add(studentWeeks, "weeks")
        .endOf("day");
    } else {
      // ADD ONLY FOR CURRENT WEEK
      rangeStart = weekStart;
      rangeEnd = weekEnd;
    }
    // -------------------------------------------------

    // -------------------------------------------------
    // FETCH INSTANCES
    const query = {
      packageId: classId,
      realDate: { $gte: rangeStart.toDate(), $lte: rangeEnd.toDate() }
    };

    if (applyFullWeek === false) {
      query.weekday = weekday;
    }

    instancesToUpdate = await Instance.find(query).populate("packageId");

    if (!instancesToUpdate.length) {
      return res.status(404).json({
        message: "No matching class instances found."
      });
    }
    // -------------------------------------------------

    // -------------------------------------------------
    // COURSE MATCH VALIDATION
    const classPackage = instancesToUpdate[0].packageId;

    if (!classPackage) {
      return res.status(400).json({
        success: false,
        message: "Class package not found."
      });
    }

    const classCourseList = classPackage.course_list || [];

    if (!Array.isArray(classCourseList) || classCourseList.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Class course list is empty."
      });
    }

    if (!classCourseList.includes(studentCourse)) {
      return res.status(400).json({
        success: false,
        message: "Student course does not match class course."
      });
    }
    // -------------------------------------------------

    // -------------------------------------------------
    // EXISTING VALIDATION – PRESERVED
    if (applyFullWeek === true) {
      const existsAnywhere = instancesToUpdate.some(inst =>
        inst.students.some(s => String(s.studentId) === String(studentId))
      );

      if (existsAnywhere) {
        return res.status(400).json({
          success: false,
          message: "Student is already added in one or more class instances."
        });
      }
    } else {
      const dayInstance = instancesToUpdate[0];
      const alreadyAdded = dayInstance.students.some(
        s => String(s.studentId) === String(studentId)
      );

      if (alreadyAdded) {
        return res.status(400).json({
          success: false,
          message: "Student is already assigned for this weekday."
        });
      }
    }
    // -------------------------------------------------

    // -------------------------------------------------
    // SAVE STUDENT
    for (const inst of instancesToUpdate) {
      inst.students.push({
        studentId,
        paymentScheme,
        room,
        weekday: inst.weekday,
        time,
        joinedDate: new Date()
      });
      await inst.save();
    }
    // -------------------------------------------------

    // UPDATE BOOKING STATUS
    await Booking.findByIdAndUpdate(
      studentId,
      { $set: { classed: true } },
      { new: true }
    );

    return res.json({
      success: true,
      message: "Student assigned successfully.",
      updatedInstances: instancesToUpdate.length
    });

  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message
    });
  }
};
