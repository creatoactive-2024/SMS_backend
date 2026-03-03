const Booking = require("../../models/bookinghubspotdata");
const HubspotContact = require("../../models/HubspotContact");

// ----------------- DATE RANGE BUILDER -----------------
function computeDateRange(period, start, end) {
  const now = new Date();
  let startDate = null;
  let endDate = end ? new Date(end) : now;

  if (period === "custom" && start && end) {
    startDate = new Date(start);
    return { startDate, endDate };
  }

  switch ((period || "all").toLowerCase()) {
    case "week":
      startDate = new Date();
      startDate.setDate(now.getDate() - 7);
      break;
    case "month":
      startDate = new Date();
      startDate.setMonth(now.getMonth() - 1);
      break;
    case "quarter":
      startDate = new Date();
      startDate.setMonth(now.getMonth() - 3);
      break;
    case "year":
      startDate = new Date();
      startDate.setFullYear(now.getFullYear() - 1);
      break;
    case "all":
    default:
      startDate = null;
  }
  return { startDate, endDate };
}

function buildDateMatch(startDate, endDate) {
  if (!startDate) return {};
  return {
    $expr: {
      $and: [
        {
          $gte: [
            { $ifNull: ["$createdAt", "$hs_analytics_last_timestamp"] },
            startDate,
          ],
        },
        {
          $lte: [
            { $ifNull: ["$createdAt", "$hs_analytics_last_timestamp"] },
            endDate,
          ],
        },
      ],
    },
  };
}

// ----------------- MAIN CONTROLLER -----------------
exports.getDashboardStats = async (req, res) => {
  try {
    const period = (req.query.period || "all").toLowerCase();
    const { startDate, endDate } = computeDateRange(
      period,
      req.query.start,
      req.query.end
    );

    const hubspotMatch = buildDateMatch(startDate, endDate);
    const bookingMatch = buildDateMatch(startDate, endDate);

    // ----------- COUNTS -----------
    const bookingCounts = {
      total: await Booking.countDocuments(),
      active: await Booking.countDocuments({ student_status: "Active" }),
      enrolled: await Booking.countDocuments({ student_status: "Enrolled" }),
      completed: await Booking.countDocuments({ student_status: "Completed" }),
      cancelled: await Booking.countDocuments({ student_status: "Cancelled" }),
    };

    const enquiriesTotal = await HubspotContact.countDocuments();
    const enquiriesPeriod = startDate
      ? await HubspotContact.countDocuments(hubspotMatch)
      : enquiriesTotal;

    const conversionRate =
      enquiriesPeriod > 0
        ? ((bookingCounts.active / enquiriesPeriod) * 100).toFixed(1) + "%"
        : "0%";

    // ----------- PIE CHART (NATIONALITY) -----------
    const pieNationality = await Booking.aggregate([
      { $match: { student_status: "Active" } },
      {
        $group: {
          _id: { $ifNull: ["$nationality", "Unknown"] },
          value: { $sum: 1 },
        },
      },
      { $sort: { value: -1 } },
    ]);

    // ----------- BAR CHART (MONTHLY) -----------
    const enquiriesByMonth = await HubspotContact.aggregate([
      { $match: hubspotMatch },
      {
        $project: {
          monthKey: {
            $dateToString: {
              format: "%Y-%m",
              date: {
                $ifNull: ["$createdAt", "$hs_analytics_last_timestamp"],
              },
            },
          },
        },
      },
      { $group: { _id: "$monthKey", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    const bookingsByMonth = await Booking.aggregate([
      { $match: bookingMatch },
      { $match: { student_status: "Active" } },
      {
        $project: {
          monthKey: {
            $dateToString: {
              format: "%Y-%m",
              date: {
                $ifNull: ["$createdAt", "$hs_analytics_last_timestamp"],
              },
            },
          },
        },
      },
      { $group: { _id: "$monthKey", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    const map = new Map();
    enquiriesByMonth.forEach((e) =>
      map.set(e._id, { period: e._id, enquiries: e.count, bookings: 0 })
    );
    bookingsByMonth.forEach((b) =>
      map.has(b._id)
        ? (map.get(b._id).bookings = b.count)
        : map.set(b._id, { period: b._id, enquiries: 0, bookings: b.count })
    );
    const timeSeries = Array.from(map.values());

    // ----------- INSIGHTS (FILTER NULLS) -----------

   const topFinalPages = await HubspotContact.aggregate([
  { $match: hubspotMatch },
  {
    $match: {
      "properties.hs_analytics_last_url": { $ne: null }
    }
  },
  {
    $group: {
      _id: "$properties.hs_analytics_last_url",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 }
]);


    const enquiryPages = await HubspotContact.aggregate([
      { $match: hubspotMatch },
      {
        $facet: {
          first_touch_pages: [
            { $match: { hs_analytics_first_url: { $ne: null } } },
            {
              $group: {
                _id: "$hs_analytics_first_url",
                count: { $sum: 1 },
              },
            },
            { $sort: { count: -1 } },
            { $limit: 10 },
          ],
          last_touch_pages: [
            { $match: { hs_analytics_last_url: { $ne: null } } },
            {
              $group: {
                _id: "$hs_analytics_last_url",
                count: { $sum: 1 },
              },
            },
            { $sort: { count: -1 } },
            { $limit: 10 },
          ],
        },
      },
    ]);

  const firstTouchChannels = await HubspotContact.aggregate([
  { $match: hubspotMatch },
  {
    $match: {
      "properties.hs_analytics_source": { $ne: null }
    }
  },
  {
    $group: {
      _id: {
        source: "$properties.hs_analytics_source",
        source_1: "$properties.hs_analytics_source_data_1",
        source_2: "$properties.hs_analytics_source_data_2"
      },
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } }
]);


    const lastTouchChannels = await HubspotContact.aggregate([
      { $match: hubspotMatch },
      { $match: { hs_latest_source: { $ne: null } } },
      {
        $group: {
          _id: {
            source: "$hs_latest_source",
            source_1: "$hs_latest_source_data_1",
            source_2: "$hs_latest_source_data_2",
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const objectSourceBreakdown = await HubspotContact.aggregate([
      { $match: hubspotMatch },
      { $match: { hs_object_source: { $ne: null } } },
      {
        $group: {
          _id: {
            source: "$hs_object_source",
            label: "$hs_object_source_label",
            detail: "$hs_object_source_detail_1",
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // ----------- RESPONSE -----------
    return res.status(200).json({
      success: true,
      period,
      dateRange: { startDate, endDate },
      summary: {
        enquiries: enquiriesPeriod,
        bookings: bookingCounts.active,
        conversion_rate: conversionRate,
      },
      stats: {
        bookinghubspotdata: bookingCounts,
        hubspot_contacts: {
          total: enquiriesTotal,
          period_total: enquiriesPeriod,
        },
      },
      charts: {
        bar_chart: timeSeries,
        pie_chart_nationality: pieNationality,
      },
      insights: {
        top_final_pages: topFinalPages,
        enquiry_pages: {
          first_touch: enquiryPages?.[0]?.first_touch_pages || [],
          last_touch: enquiryPages?.[0]?.last_touch_pages || [],
        },
        channels: {
          first_touch: firstTouchChannels,
          last_touch: lastTouchChannels,
        },
        object_sources: objectSourceBreakdown,
      },
    });
  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
