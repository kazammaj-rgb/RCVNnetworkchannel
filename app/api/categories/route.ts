import { NextResponse } from "next/server";
import { getCategoriesItems } from "@/lib/data-store";

export async function GET() {
    return NextResponse.json(getCategoriesItems());
}
