import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySession, SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { createStoreGig, getApprovedGigsFromStore } from "@/lib/gigs/gigsStore";

const EXPRESS_BASE = process.env.EXPRESS_URL || "http://localhost:5000/api/gigs";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();

    // 1. Try Express backend if online
    try {
      const expressUrl = `${EXPRESS_BASE}${queryString ? "?" + queryString : ""}`;
      const res = await fetch(expressUrl, {
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(1200),
      });
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json(data);
      }
    } catch {}

    // 2. Reliable fallback from stored gigs
    const gigs = getApprovedGigsFromStore();
    return NextResponse.json({
      success: true,
      count: gigs.length,
      gigs,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const token =
      cookieStore.get(SESSION_COOKIE_NAME)?.value ||
      request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json(
        { error: "Authentication required. Please sign in as a freelancer to create a gig." },
        { status: 401 }
      );
    }

    const session = verifySession(token);
    if (!session || !session.email) {
      return NextResponse.json(
        { error: "Invalid or expired session. Please log in again." },
        { status: 401 }
      );
    }

    // Role check: Only freelancers and admins can create gigs
    if (session.role !== "freelancer" && session.role !== "admin") {
      return NextResponse.json(
        { error: "Only accounts registered as Freelancers can create and publish gigs." },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validate essential fields
    if (!body.title || body.title.trim().length < 10) {
      return NextResponse.json(
        { error: "Gig title is required and must be at least 10 characters." },
        { status: 400 }
      );
    }
    if (!body.category || !body.category.trim()) {
      return NextResponse.json({ error: "Please select a valid gig category." }, { status: 400 });
    }

    let expressCreated = null;

    // 1. Forward to Express/MongoDB backend if running
    try {
      const expressRes = await fetch(EXPRESS_BASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Cookie: `token=${token}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(1500),
      });

      if (expressRes.ok) {
        const expressData = await expressRes.json();
        if (expressData?.gig) {
          expressCreated = expressData.gig;
        }
      }
    } catch {}

    // 2. Persist in reliable store
    const localGig = createStoreGig({
      ...body,
      id: expressCreated?._id || expressCreated?.id,
      _id: expressCreated?._id,
      freelancerId: session.id,
      freelancer: {
        id: session.id,
        name: session.name,
        email: session.email,
        avatar: session.avatar,
      },
      status: "pending", // Strict rule: Pending administrator approval
    });

    return NextResponse.json(
      {
        success: true,
        gig: expressCreated || localGig,
        message: "Gig created successfully and submitted for administrator approval.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Gig Creation API Error]", err);
    return NextResponse.json({ error: err.message || "Failed to create gig." }, { status: 500 });
  }
}
