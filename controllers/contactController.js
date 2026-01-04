exports.getContact = (req, res) => {
  res.render("contact", {
    title: "Contact Us - FC_FYR",
    activePage: "contact",
    message: null, // Ensure message is defined
  });
};

exports.postContact = (req, res) => {
  try {
    const {
      contact_type,
      general_name,
      general_email,
      general_subject,
      general_message,
      submitter_name,
      submitter_email,
      hostel_name,
      hostel_area,
      hostel_contact,
      hostel_type,
      hostel_gender,
      hostel_rent,
      hostel_notes,
    } = req.body;

    console.log("Contact form submitted:", {
      contact_type,
      general_name,
      general_email,
      general_subject,
      general_message,
      submitter_name,
      submitter_email,
      hostel_name,
      hostel_area,
      hostel_contact,
      hostel_type,
      hostel_gender,
      hostel_rent,
      hostel_notes,
    });

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Process the submission

    let successMessage =
      "Thank you for your message! We will get back to you soon.";

    if (contact_type === "new_hostel") {
      successMessage =
        "Thank you for submitting a new hostel/PG! We will review it and add it to our database soon.";
    }

    res.render("contact", {
      title: "Contact Us - FC_FYR",
      activePage: "contact",
      message: successMessage,
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    res.render("contact", {
      title: "Contact Us - FC_FYR",
      activePage: "contact",
      message:
        "Sorry, there was an error processing your request. Please try again.",
    });
  }
};
