import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { generateId } from "@/lib/db";

const UPLOAD_DIR = path.join(process.cwd(), "public", "articles");

// Ensure upload directory exists
async function ensureUploadDir() {
  try {
    await fs.access(UPLOAD_DIR);
  } catch {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureUploadDir();

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const articleId = formData.get("articleId") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "File must be an image" }, { status: 400 });
    }

    // Generate unique filename
    const ext = file.name.split(".").pop() || "jpg";
    const filename = `${articleId}-${generateId()}.${ext}`;
    const filepath = path.join(UPLOAD_DIR, filename);

    // Convert file to buffer and save
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await fs.writeFile(filepath, buffer);

    // Return public URL
    const imageUrl = `/articles/${filename}`;
    const imageKey = filename;

    return NextResponse.json(
      { imageUrl, imageKey, filename },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error.message || "Upload failed" },
      { status: 500 }
    );
  }
}

// DELETE endpoint to remove image
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const imageKey = searchParams.get("imageKey");

    if (!imageKey) {
      return NextResponse.json({ error: "No imageKey provided" }, { status: 400 });
    }

    const filepath = path.join(UPLOAD_DIR, imageKey);

    try {
      await fs.unlink(filepath);
      return NextResponse.json({ success: true }, { status: 200 });
    } catch {
      // File might already be deleted
      return NextResponse.json({ success: true }, { status: 200 });
    }
  } catch (error: any) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { error: error.message || "Delete failed" },
      { status: 500 }
    );
  }
}
