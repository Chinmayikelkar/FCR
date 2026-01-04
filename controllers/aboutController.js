exports.getAbout = (req, res) => {
  res.render("about", {
    title: "About Us - FC_FYR",
    activePage: "about",
  });
};
