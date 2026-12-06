import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Showroom" | "Frames" | "Lookbook" | "Eye Care";
  imageUrl: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const GALLERY_FILE = path.join(DATA_DIR, "gallery.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "assets", "gallery");

const SEED_GALLERY: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Sunlit Showroom Atelier",
    category: "Showroom",
    imageUrl: "/assets/showroom/showroom-main.svg",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "gal-02",
    title: "Emerald Signature Frame",
    category: "Frames",
    imageUrl: "/assets/products/hero-frame.png",
    createdAt: "2026-12-02T10:00:00.000Z",
  },
  {
    id: "gal-03",
    title: "Optical Lens Surfacing",
    category: "Eye Care",
    imageUrl: "/assets/banners/eyecare-lens.svg",
    createdAt: "2026-12-03T10:00:00.000Z",
  },
  {
    id: "gal-04",
    title: "Aarav Obsidian Wayfarer",
    category: "Lookbook",
    imageUrl: "/assets/products/arjun-wayfarer.svg",
    createdAt: "2026-12-04T10:00:00.000Z",
  },
];

async function readGallery(): Promise<GalleryItem[]> {
  try {
    const raw = await fs.readFile(GALLERY_FILE, "utf-8");
    return JSON.parse(raw) as GalleryItem[];
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(GALLERY_FILE, JSON.stringify(SEED_GALLERY, null, 2));
    return SEED_GALLERY;
  }
}

async function writeGallery(items: GalleryItem[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(GALLERY_FILE, JSON.stringify(items, null, 2));
}

export async function GET() {
  const items = await readGallery();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const title = String(formData.get("title") ?? "Vistara Curated").trim() || "Vistara Curated";
    const categoryRaw = String(formData.get("category") ?? "Lookbook");
    const category = (
      ["Showroom", "Frames", "Lookbook", "Eye Care"].includes(categoryRaw)
        ? categoryRaw
        : "Lookbook"
    ) as GalleryItem["category"];

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Please select an image file." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || ".jpg";
    const allowedExt = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
    const safeExt = allowedExt.includes(ext) ? ext : ".jpg";
    const filename = `vistara-${Date.now()}${safeExt}`;

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, filename), bytes);

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title,
      category,
      imageUrl: `/assets/gallery/${filename}`,
      createdAt: new Date().toISOString(),
    };

    const existing = await readGallery();
    const updated = [newItem, ...existing];
    await writeGallery(updated);

    return NextResponse.json({ item: newItem, items: updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to upload image." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing gallery item id." }, { status: 400 });
  }
  const existing = await readGallery();
  const updated = existing.filter((item) => item.id !== id);
  await writeGallery(updated);
  return NextResponse.json({ items: updated });
}
