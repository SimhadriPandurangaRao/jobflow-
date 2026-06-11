import { createRemoteJWKSet, jwtVerify } from "jose";
import type { NextFunction, Request, Response } from "express";
import { prisma } from "@jobflow/database";
import { env, isProduction } from "../config/env.js";
import { ApiError } from "./errors.js";

const issuer = env.CLERK_JWT_ISSUER?.replace(/\/$/, "");
const jwks = issuer ? createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`)) : null;

function extractBearer(req: Request) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return null;
  }

  return header.slice("Bearer ".length);
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = extractBearer(req);

    if (!token) {
      throw new ApiError(401, "Authentication required", "AUTH_REQUIRED");
    }

    let claims: Record<string, unknown>;

    if (jwks && issuer) {
      const verified = await jwtVerify(token, jwks, {
        issuer,
      });
      claims = verified.payload as Record<string, unknown>;
    } else if (!isProduction && token === "dev-token") {
      claims = {
        sub: "dev_user_001",
        email: "demo@jobflow.local",
        name: "Demo Job Seeker",
      };
    } else {
      throw new ApiError(401, "Clerk JWT issuer is not configured", "AUTH_CONFIG_MISSING");
    }

    const clerkId = String(claims.sub ?? "");
    if (!clerkId) {
      throw new ApiError(401, "Invalid auth token", "INVALID_TOKEN");
    }

    const email = String(claims.email ?? claims.email_address ?? `${clerkId}@clerk.local`);
    const name = claims.name ? String(claims.name) : undefined;

    const user = await prisma.user.upsert({
      where: { clerkId },
      update: {
        email,
        name,
        lastLoginAt: new Date(),
      },
      create: {
        clerkId,
        email,
        name,
        subscriptions: {
          create: {
            plan: "FREE",
            status: "ACTIVE",
            aiLimit: 20,
          },
        },
        profile: {
          create: {
            headline: "Open to new opportunities",
          },
        },
      },
    });

    req.currentUser = user;
    req.auth = {
      clerkId,
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(...roles: Array<"JOB_SEEKER" | "RECRUITER" | "ADMIN">) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      return next(new ApiError(401, "Authentication required", "AUTH_REQUIRED"));
    }

    if (!roles.includes(req.auth.role)) {
      return next(new ApiError(403, "You do not have access to this resource", "FORBIDDEN"));
    }

    next();
  };
}
