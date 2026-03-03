

// const { body, validationResult } = require('express-validator');
// const Collection = require('../models/classes');
// const moment = require('moment');

// // Function to calculate the end date based on the start date and number of weeks
// const calculateEndDate = (startDate, weeks) => {
//     return moment(startDate).add(weeks, 'weeks').format('YYYY-MM-DD');
// };

// // Function to check for class overlaps
// const checkClassOverlap = async (classData) => {
//     const { classrooms, teacher, from, end, start_date, weekdays } = classData;
//     const endDate = calculateEndDate(start_date, classData.weeks);

//     // Step 1: Find classes that match the same room
//     const roomOverlaps = await Collection.find({
//         classrooms: { $in: classrooms }
//     });

//     if (roomOverlaps.length === 0) return [];

//     // Step 2: Among the found classes, check if the time overlaps
//     const timeOverlaps = roomOverlaps.filter(cls => {
//         return (
//             (cls.from < end && cls.end > from) || // Overlapping time
//             (cls.from >= from && cls.from < end) || // Starts within the range
//             (cls.end > from && cls.end <= end) // Ends within the range
//         );
//     });

//     if (timeOverlaps.length === 0) return [];

//     // Step 3: Among the classes with overlapping times, check if the date overlaps
//     const dateOverlaps = timeOverlaps.filter(cls => {
//         return (
//             moment(cls.start_date).isSameOrBefore(endDate) &&
//             moment(cls.end_date).isSameOrAfter(start_date)
//         );
//     });

//     if (dateOverlaps.length === 0) return [];

//     // Step 4: Among the classes with overlapping dates, check if the weekdays overlap
//     const weekdaysOverlaps = dateOverlaps.filter(cls => {
//         return cls.weekdays.some(day => weekdays.includes(day));
//     });

//     return weekdaysOverlaps;
// };

// const validateClassMiddleware = [
//     body('class_name').not().isEmpty().withMessage('Please enter name'),
//     body('weeks').not().isEmpty().withMessage('Please enter weeks'),
//     body('internalComment').not().isEmpty().withMessage('Please enter Internal Comment'),
//     body('level').not().isEmpty().withMessage('Please select Level'),
//     body('weekdays').isArray().withMessage('Please select weekdays'),
//     body('from').not().isEmpty().withMessage('Please enter start time'),
//     body('end').not().isEmpty().withMessage('Please enter end time'),
//     body('start_date').not().isEmpty().withMessage('Please enter start date'),
//     body('classrooms').not().isEmpty().withMessage('Please select classrooms'),
//     body('teacher').not().isEmpty().withMessage('Please select teacher')
// ];

// const validateClassHandler = async (req, res) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//         return res.status(400).json({ errors: errors.array() });
//     }

//     const classData = req.body;
//     classData.end_date = calculateEndDate(classData.start_date, classData.weeks);

//     try {
//         const overlappingClasses = await checkClassOverlap(classData);

//         if (overlappingClasses.length > 0) {
//             const overlapDetails = overlappingClasses.map(cls => ({
//                 date: cls.start_date,
//                 time: `${cls.from} - ${cls.end}`,
//                 weekdays: cls.weekdays,
//                 teacher: cls.teacher
//             }));

//             return res.status(400).json({
//                 message: 'Class overlaps with an existing class in the same room on the same date and time',
//                 overlappingClasses: overlapDetails
//             });
//         }

//         const newClass = new Collection(classData);
//         await newClass.save();

//         res.status(201).json({ message: 'Class created successfully' });
//     } catch (error) {
//         console.error('Error creating class:', error);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// module.exports = {
//     validateClassMiddleware,
//     validateClassHandler
// };



// const { body, validationResult } = require('express-validator');
// const Collection = require('../models/classes');
// const Classroom = require('../models/classrooms'); // Assuming there is a Classroom model
// const moment = require('moment');

// // Function to calculate the end date based on the start date and number of weeks
// const calculateEndDate = (startDate, weeks) => {
//     return moment(startDate).add(weeks, 'weeks').format('YYYY-MM-DD');
// };

// // Function to check for class overlaps
// const checkClassOverlap = async (classData, classroom) => {
//     const { from, end, start_date, weekdays } = classData;
//     const endDate = calculateEndDate(start_date, classData.weeks);

//     // Step 1: Find classes that match the same room
//     const roomOverlaps = await Collection.find({
//         classrooms: classroom
//     });

//     if (roomOverlaps.length === 0) return false;

//     // Step 2: Among the found classes, check if the time overlaps
//     const timeOverlaps = roomOverlaps.filter(cls => {
//         return (
//             (cls.from < end && cls.end > from) || // Overlapping time
//             (cls.from >= from && cls.from < end) || // Starts within the range
//             (cls.end > from && cls.end <= end) // Ends within the range
//         );
//     });

//     if (timeOverlaps.length === 0) return false;

//     // Step 3: Among the classes with overlapping times, check if the date overlaps
//     const dateOverlaps = timeOverlaps.filter(cls => {
//         return (
//             moment(cls.start_date).isSameOrBefore(endDate) &&
//             moment(cls.end_date).isSameOrAfter(start_date)
//         );
//     });

//     if (dateOverlaps.length === 0) return false;

//     // Step 4: Among the classes with overlapping dates, check if the weekdays overlap
//     const weekdaysOverlaps = dateOverlaps.filter(cls => {
//         return cls.weekdays.some(day => weekdays.includes(day));
//     });

//     return weekdaysOverlaps.length > 0;
// };

// const validateClassMiddleware = [
//     body('start_date').not().isEmpty().withMessage('Please enter start date'),
//     body('weeks').not().isEmpty().withMessage('Please enter weeks'),
//     body('from').not().isEmpty().withMessage('Please enter start time'),
//     body('end').not().isEmpty().withMessage('Please enter end time'),
//     body('weekdays').isArray().withMessage('Please select weekdays')
// ];

// const validateClassHandler = async (req, res) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//         return res.status(400).json({ errors: errors.array() });
//     }

//     const classData = req.body;
//     classData.end_date = calculateEndDate(classData.start_date, classData.weeks);

//     try {
//         const allClassrooms = await Classroom.find({}, 'title');
//         const availableRooms = [];

//         for (const classroom of allClassrooms) {
//             const isOverlapping = await checkClassOverlap(classData, classroom.title);
//             if (!isOverlapping) {
//                 availableRooms.push(classroom.title);
//             }
//         }

//         if (availableRooms.length === 0) {
//             return res.status(400).json({
//                 message: 'No available rooms. Please change date, number of weeks, time, or weekdays.'
//             });
//         }

//         res.status(200).json({
//             message: 'Available rooms found',
//             availableRooms
//         });
//     } catch (error) {
//         console.error('Error finding available rooms:', error);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// module.exports = {
//     validateClassMiddleware,
//     validateClassHandler
// };


// last imp code


// const { body, validationResult } = require('express-validator');
// const Collection = require('../models/classes');
// const Classroom = require('../models/classrooms'); // Assuming there is a Classroom model
// const moment = require('moment');

// // Function to calculate the end date based on the start date and number of weeks
// const calculateEndDate = (startDate, weeks) => {
//     return moment(startDate).add(weeks, 'weeks').format('YYYY-MM-DD');
// };

// // Function to check for class overlaps
// const checkClassOverlap = async (classData, classroom) => {
//     const { from, end, start_date, weekdays } = classData;
//     const endDate = calculateEndDate(start_date, classData.weeks);

//     // Step 1: Find classes that match the same room
//     const roomOverlaps = await Collection.find({
//         classrooms: classroom
//     });

//     if (roomOverlaps.length === 0) return false;

//     // Step 2: Among the found classes, check if the time overlaps
//     const timeOverlaps = roomOverlaps.filter(cls => {
//         return (
//             (cls.from < end && cls.end > from) || // Overlapping time
//             (cls.from >= from && cls.from < end) || // Starts within the range
//             (cls.end > from && cls.end <= end) // Ends within the range
//         );
//     });

//     if (timeOverlaps.length === 0) return false;

//     // Step 3: Among the classes with overlapping times, check if the date overlaps
//     const dateOverlaps = timeOverlaps.filter(cls => {
//         return (
//             moment(cls.start_date).isSameOrBefore(endDate) &&
//             moment(cls.end_date).isSameOrAfter(start_date)
//         );
//     });

//     if (dateOverlaps.length === 0) return false;

//     // Step 4: Among the classes with overlapping dates, check if the weekdays overlap
//     const weekdaysOverlaps = dateOverlaps.filter(cls => {
//         return cls.weekdays.some(day => weekdays.includes(day));
//     });

//     return weekdaysOverlaps.length > 0;
// };

// const validateClassMiddleware = [
//     body('start_date').not().isEmpty().withMessage('Please enter start date'),
//     body('weeks').not().isEmpty().withMessage('Please enter weeks'),
//     body('from').not().isEmpty().withMessage('Please enter start time'),
//     body('end').not().isEmpty().withMessage('Please enter end time'),
//     body('weekdays').isArray().withMessage('Please select weekdays')
// ];

// const validateClassHandler = async (req, res) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//         return res.status(400).json({ errors: errors.array() });
//     }

//     const classData = req.body;
//     classData.end_date = calculateEndDate(classData.start_date, classData.weeks);

//     try {
//         const allClassrooms = await Classroom.find({}, 'title');
//         let availableRooms = [];

//         // Check if class_id is provided in the request
//         if (classData.class_id) {
//             const existingClass = await Collection.findById(classData.class_id);
//             if (existingClass) {
//                 const isMatching = (
//                     existingClass.start_date.toISOString() === new Date(classData.start_date).toISOString() &&
//                     existingClass.weeks === parseInt(classData.weeks) &&
//                     existingClass.from === classData.from &&
//                     existingClass.end === classData.end &&
//                     JSON.stringify(existingClass.weekdays) === JSON.stringify(classData.weekdays)
//                 );

//                 if (isMatching) {
//                     availableRooms = existingClass.classrooms; // Use existing classrooms directly
//                 }
//             }
//         }

//         // If no match or class_id is not provided, check all classrooms for overlap
//         if (availableRooms.length === 0) {
//             for (const classroom of allClassrooms) {
//                 const isOverlapping = await checkClassOverlap(classData, classroom.title);
//                 if (!isOverlapping) {
//                     availableRooms.push(classroom.title);
//                 }
//             }
//         }

//         if (availableRooms.length === 0) {
//             return res.status(400).json({
//                 message: 'No available rooms. Please change date, number of weeks, time, or weekdays.'
//             });
//         }

//         res.status(200).json({
//             message: 'Available rooms found',
//             availableRooms
//         });
//     } catch (error) {
//         console.error('Error finding available rooms:', error);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// module.exports = {
//     validateClassMiddleware,
//     validateClassHandler
// };





const { body, validationResult } = require('express-validator');
const Collection = require('../models/classes');
const Classroom = require('../models/classrooms'); // Assuming there is a Classroom model
const moment = require('moment');

// Function to calculate the end date based on the start date and number of weeks
const calculateEndDate = (startDate, weeks) => {
    return moment(startDate).add(weeks, 'weeks').format('YYYY-MM-DD');
};

// Function to check for class overlaps
const checkClassOverlap = async (classData, classroom) => {
    const { from, end, start_date, weekdays } = classData;
    const endDate = calculateEndDate(start_date, classData.weeks);

    // Step 1: Find classes that match the same room
    const roomOverlaps = await Collection.find({
        classrooms: classroom
    });

    if (roomOverlaps.length === 0) return false;

    // Step 2: Among the found classes, check if the time overlaps
    const timeOverlaps = roomOverlaps.filter(cls => {
        return (
            (cls.from < end && cls.end > from) || // Overlapping time
            (cls.from >= from && cls.from < end) || // Starts within the range
            (cls.end > from && cls.end <= end) // Ends within the range
        );
    });

    if (timeOverlaps.length === 0) return false;

    // Step 3: Among the classes with overlapping times, check if the date overlaps
    const dateOverlaps = timeOverlaps.filter(cls => {
        return (
            moment(cls.start_date).isSameOrBefore(endDate) &&
            moment(cls.end_date).isSameOrAfter(start_date)
        );
    });

    if (dateOverlaps.length === 0) return false;

    // Step 4: Among the classes with overlapping dates, check if the weekdays overlap
    const weekdaysOverlaps = dateOverlaps.filter(cls => {
        return cls.weekdays.some(day => weekdays.includes(day));
    });

    return weekdaysOverlaps.length > 0;
};

const validateClassMiddleware = [
    body('start_date').not().isEmpty().withMessage('Please enter start date'),
    body('weeks').not().isEmpty().withMessage('Please enter weeks'),
    body('from').not().isEmpty().withMessage('Please enter start time'),
    body('end').not().isEmpty().withMessage('Please enter end time'),
    body('weekdays').isArray().withMessage('Please select weekdays')
];

const validateClassHandler = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const classData = req.body;
    classData.end_date = calculateEndDate(classData.start_date, classData.weeks);

    try {
        const allClassrooms = await Classroom.find({}, 'title');
        let availableRooms = [];

        // Step 1: Check all classrooms for overlap and find available rooms
        for (const classroom of allClassrooms) {
            const isOverlapping = await checkClassOverlap(classData, classroom.title);
            if (!isOverlapping) {
                availableRooms.push(classroom.title);
            }
        }

        // Step 2: Check if class_id is provided in the request
        if (classData.class_id) {
            const existingClass = await Collection.findById(classData.class_id);
            if (existingClass) {
                const isMatching = (
                    existingClass.start_date.toISOString() === new Date(classData.start_date).toISOString() &&
                    existingClass.weeks === parseInt(classData.weeks) &&
                    existingClass.from === classData.from &&
                    existingClass.end === classData.end &&
                    JSON.stringify(existingClass.weekdays) === JSON.stringify(classData.weekdays)
                );

                if (isMatching) {
                    availableRooms = [...new Set([...availableRooms, ...existingClass.classrooms])];
                }
            }
        }

        // Step 3: Handle the response based on availableRooms
        if (availableRooms.length === 0) {
            return res.status(400).json({
                message: 'No available rooms. Please change date, number of weeks, time, or weekdays.'
            });
        }

        res.status(200).json({
            message: 'Available rooms found',
            availableRooms: Array.from(new Set(availableRooms)) // Ensure uniqueness
        });
    } catch (error) {
        console.error('Error finding available rooms:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    validateClassMiddleware,
    validateClassHandler
};
