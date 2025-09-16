// utils/emailService.js
import { Resend } from "resend";
import { logger } from "./logger.js";
import ApiError from "./ApiError.js"; 

let resendClient = null;

export const sendEmail = async ({ to, subject, html }) => {
  const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim();
  const RESEND_FROM = process.env.RESEND_FROM?.trim();

  if (!RESEND_API_KEY) {
    throw new ApiError("Missing RESEND_API_KEY", 500, "EMAIL_CONFIG_ERROR");
  }

  if (!RESEND_FROM) {
    throw new ApiError("Missing RESEND_FROM", 500, "EMAIL_CONFIG_ERROR");
  }

  if (!resendClient) {
    resendClient = new Resend(RESEND_API_KEY); // initialize only once
  }

  try {
    const { error } = await resendClient.emails.send({
      from: RESEND_FROM,
      to,
      subject,
      html,
    });

    if (error) throw new ApiError(error.message);

    logger.info(`Email sent successfully to ${to}`);
    return true;
} catch (err) {
  logger.error({
    message: "Sending mail failed",
    email: to,
    error: err.message,  
    stack: err.stack,
    code: err.code || "EMAIL_ERROR",
  });

  throw new ApiError(`Email sending failed: ${err.message}`, 500, "EMAIL_ERROR");
}};
