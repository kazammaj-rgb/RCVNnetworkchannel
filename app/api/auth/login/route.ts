import { NextResponse } from "next/server";
import { authenticateUser } from "@/lib/data-store";

export async function POST(request: Request) {
    const payload = await request.json();
    const result = authenticateUser(payload.email, payload.password);

    if (!result) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json(result);
}
