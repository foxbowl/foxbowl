import nodemailer from "nodemailer";


export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const {
    fullName = "",
    phoneNumber = "",
    email = "",
    quantityRequired = "",
    businessType = "",
    message = "",
  } = req.body || {};

  if (!fullName || !phoneNumber || !email) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `Website Inquiry <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: "New Business Inquiry",
      html: `
        <h2>New Inquiry Received</h2>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Quantity Required:</strong> ${quantityRequired}</p>
        <p><strong>Business Type:</strong> ${businessType}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Email Error:", error);
    return res.status(500).json({ success: false, error: "Email failed" });
  }
}
