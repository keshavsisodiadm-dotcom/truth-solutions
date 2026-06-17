import { promises as fs } from "fs";
import path from "path";
import type { CareerInput, ConsultationInput } from "@/lib/validation";

type PrismaClientType = {
  consultationInquiry: {
    create: (args: { data: Omit<ConsultationInput, "website"> }) => Promise<unknown>;
  };
  careerApplication: {
    create: (args: { data: CareerInput }) => Promise<unknown>;
  };
};

declare global {
  // eslint-disable-next-line no-var
  var truthSolutionsPrisma: PrismaClientType | undefined;
}

async function getPrisma() {
  if (!process.env.DATABASE_URL) return null;
  if (globalThis.truthSolutionsPrisma) return globalThis.truthSolutionsPrisma;

  const { PrismaClient } = await import("@prisma/client");
  globalThis.truthSolutionsPrisma =
    new PrismaClient() as unknown as PrismaClientType;
  return globalThis.truthSolutionsPrisma;
}

async function appendLocalFile(
  collection: string,
  payload: Record<string, unknown>
) {
  const dir = path.join(process.cwd(), ".local-data");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${collection}.jsonl`);
  await fs.appendFile(
    file,
    `${JSON.stringify({ createdAt: new Date().toISOString(), ...payload })}\n`,
    "utf8"
  );
}

export async function saveConsultation(input: ConsultationInput) {
  const { website: _website, ...data } = input;
  const prisma = await getPrisma();

  if (prisma) {
    return prisma.consultationInquiry.create({ data });
  }

  return appendLocalFile("consultation-inquiries", data);
}

export async function saveCareerApplication(input: CareerInput) {
  const prisma = await getPrisma();

  if (prisma) {
    return prisma.careerApplication.create({ data: input });
  }

  return appendLocalFile("career-applications", input);
}
