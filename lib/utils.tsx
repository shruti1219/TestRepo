import nodemailer from 'nodemailer';

/**
 * @typedef {object} MailOptions
 * @property {string} from - The email address of the sender
 * @property {string} to - The email address of the receiver
 * @property {string} subject - The subject of the email
 * @property {string} text - The plaintext version of the message
 * @property {string} html - The HTML version of the message
 */

/**
 * Sends an email.
 *
 * @param {MailOptions} options - The email options
 * @returns {Promise<nodemailer.SentMessageInfo>} The result of the email sending
 * @throws {Error} If the email could not be sent
 */
export async function sendEmail(options: MailOptions): Promise<nodemailer.SentMessageInfo> {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  try {
    const info = await transporter.sendMail(options);
    return info;
  } catch (error) {
    console.error(`Failed to send email: ${error.message}`);
    throw error;
  }
}