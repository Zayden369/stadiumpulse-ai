import { z } from "zod";
import { supportedLanguages } from "../services/translationService.js";
import { sanitizeInput } from "../utils/text.js";

export const roles = ["Fan", "Volunteer", "Organizer", "Venue Staff", "Accessibility Support User"];

const safeRequiredString = (maxLength) =>
  z
    .string()
    .transform((value) => sanitizeInput(value, maxLength))
    .pipe(z.string().min(1).max(maxLength));

const safeOptionalString = (maxLength) =>
  z
    .string()
    .optional()
    .transform((value) => (value === undefined ? undefined : sanitizeInput(value, maxLength)))
    .pipe(z.string().max(maxLength).optional());

export const chatSchema = z.object({
  role: z.enum(roles),
  language: z.enum(supportedLanguages).default("English"),
  message: safeRequiredString(1000),
  userLocation: safeOptionalString(120),
  accessibilityMode: z.boolean().optional(),
  lowCrowdPreference: z.boolean().optional()
});

export const routeSchema = z.object({
  from: safeRequiredString(120),
  destination: safeRequiredString(120),
  accessibilityMode: z.boolean().default(false),
  lowCrowdPreference: z.boolean().default(false)
});

export const announcementSchema = z.object({
  audience: z.enum(["fans", "staff", "volunteers", "accessibility"]),
  language: z.enum(supportedLanguages).default("English"),
  zoneName: safeRequiredString(120),
  message: safeRequiredString(500)
});

export const emergencyAlertSchema = z.object({
  role: z.enum(roles),
  message: safeRequiredString(500),
  userLocation: safeOptionalString(120)
});

export const transportRecommendationSchema = z.object({
  accessibilityMode: z.boolean().default(false),
  sustainabilityPreference: z.boolean().default(true)
});

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: "Invalid request body",
        details: result.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    req.body = result.data;
    return next();
  };
}
