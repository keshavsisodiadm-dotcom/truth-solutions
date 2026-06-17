import { z } from "zod";

const phonePattern = /^[0-9+\-\s()]{8,20}$/;

export const consultationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  companyName: z.string().trim().min(2).max(160),
  contactNumber: z.string().trim().regex(phonePattern),
  email: z.string().trim().email().max(180),
  propertyType: z.string().trim().min(2).max(120),
  city: z.string().trim().min(2).max(100),
  address: z.string().trim().min(8).max(600),
  requirement: z.string().trim().min(12).max(1200),
  guardsRequired: z.coerce.number().int().min(1).max(10000),
  needCctv: z.enum(["Yes", "No"]),
  needDrone: z.enum(["Yes", "No"]),
  preferredDate: z.string().trim().min(4).max(40),
  preferredTime: z.string().trim().min(2).max(40),
  website: z.string().optional()
});

export const careerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  mobile: z.string().trim().regex(phonePattern),
  city: z.string().trim().min(2).max(100),
  experience: z.string().trim().min(1).max(120),
  resumeName: z.string().trim().max(220).optional(),
  resumeSize: z.number().int().nonnegative().optional(),
  resumeType: z.string().trim().max(120).optional()
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export type CareerInput = z.infer<typeof careerSchema>;
