const express = require("express");
const router = express.Router();

const homeRoutes = require("./home");
const searchRoutes = require("./search");
const aboutRoutes = require("./about");
const contactRoutes = require("./contact");

// Add this route to see what data quality issues exist
router.get("/debug/data-quality", async (req, res) => {
  try {
    const stats = await hostelModel.getHostelStats();
    const sampleWithNulls = await pool.query(`
            SELECT 
                hostel_id,
                hostel_name,
                area,
                rent_per_person,
                deposit,
                number_of_people,
                gendertype
            FROM hostel_details 
            WHERE rent_per_person IS NULL 
               OR deposit IS NULL 
               OR number_of_people IS NULL 
               OR gendertype IS NULL
            LIMIT 10
        `);

    res.json({
      statistics: stats,
      sampleRecordsWithNulls: sampleWithNulls.rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add to routes/index.js or create a debug route
router.get("/debug/hostels", async (req, res) => {
  try {
    const allHostels = await hostelModel.getAllHostels();
    const areas = await hostelModel.getAllAreas();

    res.json({
      totalHostels: allHostels.length,
      totalAreas: areas.length,
      sampleHostels: allHostels.slice(0, 10),
      areas: areas.slice(0, 10),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.use("/", homeRoutes);
router.use("/search", searchRoutes);
router.use("/about", aboutRoutes);
router.use("/contact", contactRoutes);

module.exports = router;
