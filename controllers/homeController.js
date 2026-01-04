exports.getHome = (req, res) => {
  res.render("index", {
    title: "FC_FYR - Hostel/PG Finder - Home",
    activePage: "home",
  });
};
