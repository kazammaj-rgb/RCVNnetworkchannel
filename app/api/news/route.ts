import { NextResponse } from "next/server";
import { addNewsItem, deleteNewsItem, getNewsItems, updateNewsItem } from "@/lib/data-store";

export async function GET() {
    return NextResponse.json(getNewsItems());
}

export async function POST(request: Request) {
    const payload = await request.json();
    const created = addNewsItem(payload);
    return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: Request) {
    const payload = await request.json();
    const updated = updateNewsItem(payload.id, payload);
    return NextResponse.json(updated);
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const deleted = deleteNewsItem(id ?? "");
    return NextResponse.json({ deleted });
}
