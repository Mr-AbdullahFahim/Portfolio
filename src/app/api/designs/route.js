import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const IMAGE = /\.(png|jpe?g|webp|gif|avif|svg)$/i;

export async function GET() {
  try {
    const imageDir = path.join(process.cwd(), "public/designs");
    if (fs.existsSync(imageDir)) {
      const filenames = fs
        .readdirSync(imageDir)
        .filter((f) => IMAGE.test(f))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      return NextResponse.json({ files: filenames });
    }
    return NextResponse.json({ files: [] });
  } catch (error) {
    console.error("Error reading designs directory:", error);
    return NextResponse.json({ error: "Failed to load images", files: [] }, { status: 500 });
  }
}
