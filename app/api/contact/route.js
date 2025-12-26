import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    // Unified data structure for both forms
    const {
           formId, 
                 name,         // from ContactForm
      firstName,    // from ContactSection
      company,
      email,
      phone,
      message,
      services,     // optional
    } = body;

    const senderName = name || firstName || "Visitor";
        const formLabel = formId || "OptioLeads Form";
            const websiteName = "OPTIOLeads";
    // ✅ Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // ✅ Compose email
    const mailOptions = {
      from: `"VisioChart Website" <${process.env.SMTP_USER}>`,
      to: "info@visiochart.com",
   subject: `${websiteName} - New Inquiry ${formLabel}`,
      html: `
        <h2>New Inquiry from ${formLabel}</h2>
        <p><strong>Name:</strong> ${senderName}</p>
        <p><strong>Company:</strong> ${company || "N/A"}</p>
        <p><strong>Email:</strong> ${email || "N/A"}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Message:</strong> ${message || "N/A"}</p>
        ${
          services && services.length > 0
            ? `<p><strong>Selected Services:</strong> ${services.join(", ")}</p>`
            : ""
        }
      `,
    };

    await transporter.sendMail(mailOptions);

    return Response.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    return Response.json({ success: false, message: "Failed to send email" });
  }
}
