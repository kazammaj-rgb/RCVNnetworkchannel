import { NextResponse } from "next/server";
import { addVideoItem, getVideoItems } from "@/lib/data-store";

export async function GET() {
    return NextResponse.json(getVideoItems());
}

export async function POST(request: Request) {
    const payload = await request.json();
    const created = addVideoItem(payload);
    return NextResponse.json(created, { status: 201 });
}
