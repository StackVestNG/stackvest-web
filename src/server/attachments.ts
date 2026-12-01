import "server-only";

import { getFilesError } from "@/components/feedback/attachment-rules";
import type { EmailAttachment } from "./zeptomail";

const NAME_MAX_LENGTH = 80;

/** The bytes each type of file starts with, which are harder to get wrong. */
const SIGNATURES = [
  {
    mimeType: "image/png",
    extension: "png",
    bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  },
  { mimeType: "image/jpeg", extension: "jpg", bytes: [0xff, 0xd8, 0xff] },
  {
    mimeType: "application/pdf",
    extension: "pdf",
    bytes: [0x25, 0x50, 0x44, 0x46, 0x2d],
  },
] as const;

/** Keeps the name readable, but always uses the extension for the real type. */
function getSafeName(name: string, extension: string): string {
  const safeName = name
    .normalize("NFC")
    .replace(/\.[^.]*$/, "")
    .replace(/[^\p{L}\p{M}\p{N} _-]+/gu, "_")
    .trim();
  const shortName = Array.from(safeName).slice(0, NAME_MAX_LENGTH).join("");
  return `${shortName || "attachment"}.${extension}`;
}

async function readAttachment(file: File): Promise<EmailAttachment | null> {
  const content = Buffer.from(await file.arrayBuffer());
  const type = SIGNATURES.find(({ bytes }) =>
    bytes.every((byte, index) => content[index] === byte),
  );

  return type
    ? {
        name: getSafeName(file.name, type.extension),
        mimeType: type.mimeType,
        content: content.toString("base64"),
      }
    : null;
}

/** Returns the uploaded "files", or null if any of them aren't allowed. */
export async function readAttachments(
  upload: unknown,
): Promise<readonly EmailAttachment[] | null> {
  if (!(upload instanceof FormData)) return null;

  const entries = upload.getAll("files");
  const files = entries.filter((entry) => entry instanceof File);
  if (files.length !== entries.length || getFilesError(files)) return null;

  const attachments = await Promise.all(files.map(readAttachment));
  const allowed = attachments.filter((attachment) => attachment !== null);
  return allowed.length === files.length ? allowed : null;
}
