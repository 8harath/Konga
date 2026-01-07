"use server"

import emailjs from "@emailjs/nodejs"

export async function sendEmail(data: {
  name: string
  email: string
  subject: string
  message: string
}) {
  const serviceId = process.env.EMAILJS_SERVICE_ID
  const templateId = process.env.EMAILJS_TEMPLATE_ID
  const privateKey = process.env.EMAILJS_PRIVATE_KEY

  if (!serviceId || !templateId || !privateKey) {
    throw new Error("EmailJS configuration is missing")
  }

  emailjs.init({
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    privateKey: privateKey,
  })

  try {
    await emailjs.send(serviceId, templateId, {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
      to_email: "karthiksgowda28@gmail.com",
    })

    return { success: true }
  } catch (error) {
    console.error("Email send failed:", error)
    throw new Error("Failed to send email")
  }
}
