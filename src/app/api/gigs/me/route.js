import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySession, SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { getFreelancerGigsFromStore } from "@/lib/gigs/gigsStore";

const EXPRESS_BASE = process.env.EXPRESS_URL || "http://localhost:5000/api/gigs";

export async function GET(request) {
  try {
    const cookieStore = await cookies();
    const token =
      cookieStore.get(SESSION_COOKIE_NAME)?.value ||
      request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ success: true, count: 0, gigs: [] });
    }

    const session = verifySession(token);
    if (!session || !session.email) {
      return NextResponse.json({ success: true, count: 0, gigs: [] });
    }

    // 1. Try Express backend if online
    try {
      const res = await fetch(`${EXPRESS_BASE}/me`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Cookie: `token=${token}`,
        },
        signal: AbortSignal.timeout(1200),
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.gigs && Array.isArray(data.gigs) && data.gigs.length > 0) {
          return NextResponse.json(data);
        }
      }
    } catch {}

    // 2. Fallback to stored gigs
    const myGigs = getFreelancerGigsFromStore(session.email);
    return NextResponse.json({
      success: true,
      count: myGigs.length,
      gigs: myGigs,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
