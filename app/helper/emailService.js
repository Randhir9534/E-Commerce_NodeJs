const transporter = require("../config/emailVerify");

const sendConfirmationEmail = async (email, password) => {
  
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Account Created',
    html: `<h3>Dear ${email}, <br/><br/>Your account has been created</h3><p>Your Email is: <strong>${email}</strong></p><p>Your temporary password is: <strong>${password}</strong></p>`
  });
};

module.exports=sendConfirmationEmail