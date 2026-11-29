import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySession, signSession, SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { findUserByEmail, updateUserProfile } from "@/lib/auth/users";

const SUPER_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "azadbharati802223@gmail.com").toLowerCase();

export async function GET(request) {
  try {
    const cookieStore = await cookies();
    const token =
      cookieStore.get(SESSION_COOKIE_NAME)?.value ||
      request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ ok: false, user: null }, { status: 401 });
    }

    const session = verifySession(token);
    if (!session || !session.email) {
      return NextResponse.json({ ok: false, user: null }, { status: 401 });
    }

    // Look up fresh user record from database/file store
    let dbUser = findUserByEmail(session.email);
    if (!dbUser) {
      // If user exists in valid session cookie but not in users.json, create/persist them
      const upsertResult = updateUserProfile(session.email, {
        id: session.id,
        name: session.name,
        role: session.role,
        avatar: session.avatar,
      });
      dbUser = upsertResult.user;
    }

    let resolvedUser = dbUser || session;

    if (session.email.toLowerCase() === SUPER_ADMIN_EMAIL) {
      resolvedUser = {
        ...resolvedUser,
        role: "admin",
      };
    }

    return NextResponse.json({
      ok: true,
      user: resolvedUser,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const cookieStore = await cookies();
    const token =
      cookieStore.get(SESSION_COOKIE_NAME)?.value ||
      request.headers.get("authorization")?.replace("Bearer ", "");

    const body = await request.json();
    let email = null;
    let existingSession = null;

    if (token) {
      existingSession = verifySession(token);
      if (existingSession?.email) {
        email = existingSession.email;
      }
    }

    // Fallback: If token not present or expired but email passed in body
    if (!email && body.email) {
      email = body.email;
    }

    if (!email) {
      return NextResponse.json({ ok: false, error: "Authentication required to update profile." }, { status: 401 });
    }

    // 1. Forward to Express/MongoDB backend if running
    try {
      const expressBase = process.env.EXPRESS_URL || "http://localhost:5000/api/auth";
      await fetch(`${expressBase}/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(1200),
      });
    } catch {}

    const result = updateUserProfile(email, body);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
    }

    const response = NextResponse.json({
      ok: true,
      user: result.user,
      message: "Profile updated successfully",
    });

    // Refresh session cookie with the new updated user profile
    try {
      const newToken = signSession({
        id: result.user.id || existingSession?.id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
        avatar: result.user.avatar,
      });

      response.cookies.set(SESSION_COOKIE_NAME, newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
      });
    } catch (cookieErr) {
      console.warn("Could not update session cookie:", cookieErr.message);
    }

    return response;
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  return PUT(request);
}
