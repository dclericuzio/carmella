import { NextResponse } from "next/server";
import { db } from "@/lib/firebaseAdmin";

const COL = "posts";

// Change this to your allowed origin(s)
const ALLOW_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN || "*";

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOW_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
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
    const { title, imageUrl, isHome = false } = await req.json();
    if (!title || !imageUrl) {
      return NextResponse.json({ error: "title and imageUrl required" }, { status: 400, headers: corsHeaders });
    }
    const doc = await db.collection(COL).add({
      title,
      imageUrl,
      isHome,
      createdAt: new Date(),
    });
    return NextResponse.json({ id: doc.id, ok: true }, { status: 201, headers: corsHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to save" }, { status: 500, headers: corsHeaders });
  }
}

export async function PUT(req) {
  try {
    const { id, title, imageUrl, isHome } = await req.json();
    if (!id || !title || !imageUrl) {
      return NextResponse.json({ error: "id, title and imageUrl required" }, { status: 400, headers: corsHeaders });
    }
    const updateData = {
      title,
      imageUrl,
      updatedAt: new Date(),
    };
    
    // Only include isHome if it's provided
    if (isHome !== undefined) {
      updateData.isHome = isHome;
    }
    
    await db.collection(COL).doc(id).update(updateData);
    return NextResponse.json({ ok: true }, { status: 200, headers: corsHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to update" }, { status: 500, headers: corsHeaders });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: "id required" }, { status: 400, headers: corsHeaders });
    }
    await db.collection(COL).doc(id).delete();
    return NextResponse.json({ ok: true }, { status: 200, headers: corsHeaders });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500, headers: corsHeaders });
  }
}
