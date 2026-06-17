import nodemailer from "nodemailer";
import type { CareerInput, ConsultationInput } from "@/lib/validation";

function hasSmtpConfig() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

function createTransporter() {
  if (!hasSmtpConfig()) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

export async function sendConsultationEmails(input: ConsultationInput) {
  const transporter = createTransporter();
  if (!transporter) return;

  const toCompany = process.env.COMPANY_EMAIL || "truthsolutions@gmail.com";
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  await Promise.all([
    transporter.sendMail({
      from,
      to: toCompany,
      subject: `New security consultation request from ${input.fullName}`,
      text: [
        `Name: ${input.fullName}`,
        `Company: ${input.companyName}`,
        `Phone: ${input.contactNumber}`,
        `Email: ${input.email}`,
        `Property Type: ${input.propertyType}`,
        `City: ${input.city}`,
        `Address: ${input.address}`,
        `Guards Required: ${input.guardsRequired}`,
        `Need CCTV: ${input.needCctv}`,
        `Need Drone: ${input.needDrone}`,
        `Preferred Meeting: ${input.preferredDate} ${input.preferredTime}`,
        "",
        input.requirement
      ].join("\n")
    }),
    transporter.sendMail({
      from,
      to: input.email,
      subject: "TRUTH SOLUTIONS PRIVATE LIMITED received your request",
      text:
        "Thank you for contacting TRUTH SOLUTIONS PRIVATE LIMITED. Our team has received your consultation request and will connect with you shortly."
    })
  ]);
}

export async function sendCareerEmail(input: CareerInput) {
  const transporter = createTransporter();
  if (!transporter) return;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.COMPANY_EMAIL || "truthsolutions@gmail.com",
    subject: `New career application from ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Mobile: ${input.mobile}`,
      `City: ${input.city}`,
      `Experience: ${input.experience}`,
      `Resume: ${input.resumeName || "Not attached"}`
    ].join("\n")
  });
}
