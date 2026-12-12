import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sendClinicNotification } from "@/lib/gmail.server";

const appointmentSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().max(160).optional().default(""),
  request_type: z.enum(["patient", "referral"]),
  service: z.enum(["renal-care-dialysis", "internal-medicine", "laboratory", "ultrasound", "referral", "other"]),
  doctor: z.string().trim().max(120).optional().default(""),
  preferred_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferred_time: z.string().regex(/^\d{2}:\d{2}$/).optional().default(""),
  message: z.string().trim().max(1000).optional().default(""),
  consent: z.literal(true),
  company: z.string().max(0).optional().default(""),
});

export const submitAppointmentRequest = createServerFn({ method: "POST" })
  .validator(appointmentSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    const record = await base44.entities.AppointmentRequest.create({
      full_name: data.full_name,
      phone: data.phone,
      email: data.email,
      request_type: data.request_type,
      service: data.service,
      doctor: data.doctor,
      preferred_date: data.preferred_date,
      preferred_time: data.preferred_time,
      message: data.message,
      consent: data.consent,
      status: "new",
    });

    const summary = [
      `Name: ${data.full_name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Type: ${data.request_type}`,
      `Service: ${data.service}`,
      data.doctor ? `Doctor: ${data.doctor}` : null,
      `Preferred date: ${data.preferred_date}`,
      data.preferred_time ? `Preferred time: ${data.preferred_time}` : null,
      data.message ? `Message: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await sendClinicNotification(base44, {
        subject: `New appointment request from ${data.full_name}`,
        body: `A new appointment request was submitted on the clinic website.\n\n${summary}`,
      });
    } catch (error) {
      // The request is saved either way, so a failed notification must not lose it.
      console.log("Appointment notification email not sent:", error?.message ?? error);
    }

    return { id: record.id };
  });