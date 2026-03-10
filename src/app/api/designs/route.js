import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const imageDir = path.join(process.cwd(), 'public/designs');
        if (fs.existsSync(imageDir)) {
            const filenames = fs.readdirSync(imageDir);
            return NextResponse.json({ files: filenames });
        } else {
            return NextResponse.json({ files: [] });
        }
    } catch (error) {
        console.error("Error reading designs directory:", error);
        return NextResponse.json({ error: "Failed to load images", files: [] }, { status: 500 });
    }
}