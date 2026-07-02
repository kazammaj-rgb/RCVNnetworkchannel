import { NextResponse } from "next/server";
import { getDashboardStats } from "@/lib/data-store";

export async function GET() {
    return NextResponse.json(getDashboardStats());
}
