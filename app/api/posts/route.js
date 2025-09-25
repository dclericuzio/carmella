import { NextResponse } from "next/server";
import { db } from "@/lib/firebaseAdmin";

const COL = "posts";

// Change this to your allowed origin(s)
const ALLOW_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN || "*";

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOW_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

export async function OPTIONS() {
  // Preflight must return 2xx with CORS headers
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET() {
  try {
    const snap = await db.collection(COL).orderBy("createdAt", "desc").get();
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return NextResponse.json({ items }, { headers: corsHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500, headers: corsHeaders });
  }
}

export async function POST(req) {
  try {
    const { title, imageUrl } = await req.json();
    if (!title || !imageUrl) {
      return NextResponse.json({ error: "title and imageUrl required" }, { status: 400, headers: corsHeaders });
    }
    const doc = await db.collection(COL).add({
      title,
      imageUrl,
      createdAt: new Date(),
    });
    return NextResponse.json({ id: doc.id, ok: true }, { status: 201, headers: corsHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to save" }, { status: 500, headers: corsHeaders });
  }
}
