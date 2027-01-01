import { profile } from "@/lib/profile";

function escapeVCard(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export async function GET() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCard(profile.name)}`,
    `ORG:${escapeVCard(profile.company)}`,
    `TITLE:${escapeVCard(profile.role)}`,
    `TEL;TYPE=CELL:${escapeVCard(profile.phoneHref)}`,
    `URL:${escapeVCard(`https://t.me/${profile.telegramUsername}`)}`,
    `URL:${escapeVCard(profile.instagramUrl)}`,
    "END:VCARD"
  ];
  const filename = profile.name.replace(/[^a-z0-9-_]/gi, "_") || "contact";
  return new Response(lines.join("\\r\\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}.vcf"`,
      "Cache-Control": "public, max-age=3600"
    }
  });
}
