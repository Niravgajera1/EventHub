const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

// send mail function
exports.sendMail = async (to, subject, message) => {
  try {
    let transporter = nodemailer.createTransport({
      host: "mail.saturncube.com", //"mail.saturncube.com",
      port: 465, // 587
      secure: true, // true for 465, false for other ports
      auth: {
        user: "nirav.gajera@saturncube.com",
        pass: "nirav.sc@24",
      },
    });
    let info = await transporter.sendMail({
      from: "nirav.gajera@saturncube.com", // sender address
      to: to, // list of receivers
      subject: subject, // Subject line
      html: message, // html body
    });
    return info;
  } catch (err) {
    console.log(err);
    return err;
  }
};

exports.emailTemplate = async (data, type) => {
  let htmlContent;
  try {
    if (type == 1) {
      // Use absolute path from project root
      const templatePath = path.join(
        __dirname,
        "../../template/emailVerifyTemplate.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }
    if (type == 2) {
      const templatePath = path.join(
        __dirname,
        "../../template/forgotPassword.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }
    if (type == 3) {
      const templatePath = path.join(
        __dirname,
        "../../template/eventCreateTemplate.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }
    if (type == 4) {
      const templatePath = path.join(
        __dirname,
        "../../template/accountApproved.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }
    if (type == 5) {
      const templatePath = path.join(
        __dirname,
        "../../template/eventApproved.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }
    if (type == 6) {
      const templatePath = path.join(
        __dirname,
        "../../template/rejectEvent.html"
      );
      htmlContent = fs.readFileSync(templatePath, "utf-8");
    }

    // Check if htmlContent was loaded successfully
    if (!htmlContent) {
      throw new Error(`Template not found for type: ${type}`);
    }

    // Replace template variables with actual data
    for (const key in data) {
      const regex = new RegExp(`{{${key}}}`, "g");
      htmlContent = htmlContent.replace(regex, data[key]);
    }

    return htmlContent;
  } catch (error) {
    console.error("Error loading email template:", error);
    throw error;
  }
};
