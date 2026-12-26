import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const MODEL_FILES: Record<string, string> = {
  book: "book.glb",
  macbook: "macbook-m2.glb",
  imac: "imac.glb",
  ipad: "ipad-air.glb",
  iphone: "iphone-16.glb",
  cv: "cv-paper.glb",
};

export async function GET() {
  const modelsDir = path.join(process.cwd(), "public", "models");
  const available: Record<string, boolean> = {};

  for (const [key, filename] of Object.entries(MODEL_FILES)) {
    available[key] = fs.existsSync(path.join(modelsDir, filename));
  }

  return NextResponse.json(available);
}
