const hostelModel = require("../models/hostelModel");

exports.getSearch = async (req, res) => {
  try {
    const areas = await hostelModel.getAllAreas();
    // Get some sample hostels to display initially
    const sampleHostels = await hostelModel.getAllHostels();

    res.render("search", {
      title: "Search Hostels/PGs - FC_FYR",
      activePage: "search",
      areas: areas,
      results: sampleHostels, // Show some hostels initially
      filters: {},
      error: null,
      initialLoad: true,
    });
  } catch (error) {
    console.error("Error in getSearch:", error);
    res.render("search", {
      title: "Search Hostels/PGs - FC_FYR",
      activePage: "search",
      areas: [],
      results: [],
      filters: {},
      error: "Error loading search page",
      initialLoad: true,
    });
  }
};

exports.postSearch = async (req, res) => {
  try {
    const filters = {
      keyword: req.body.keyword || "",
      location: req.body.location || "",
      gender: req.body.gender || "",
      costMin: req.body.cost_min || "",
      costMax: req.body.cost_max || "",
      occupancy: req.body.occupancy || "",
      deposit: req.body.deposit || "",
    };

    console.log("Received filters:", filters);

    const results = await hostelModel.searchHostels(filters);
    const areas = await hostelModel.getAllAreas();

    console.log("Search results count:", results.length);

    res.render("search", {
      title: "Search Results - FC_FYR",
      activePage: "search",
      areas: areas,
      results: results,
      filters: filters,
      error: null,
      initialLoad: false,
    });
  } catch (error) {
    console.error("Error in postSearch:", error);
    const areas = await hostelModel.getAllAreas();
    res.render("search", {
      title: "Search Results - FC_FYR",
      activePage: "search",
      areas: areas,
      results: [],
      filters: req.body,
      error: "Error searching hostels: " + error.message,
      initialLoad: false,
    });
  }
};
