import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import path from "path";

export function GET() {
  const filePath = path.join(process.cwd(), "public", "logo.png");
  const file = readFileSync(filePath);
  return new NextResponse(file, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
