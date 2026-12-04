import { createVerify } from "node:crypto";

type TokenPayload = {
  aud?: string;
  iss?: string;
  exp?: number;
  iat?: number;
  sub?: string;
  email?: string;
  role?: unknown;
  phone_number?: string;
};

type Certs = Record<string, string>;

let certsCache: { certs: Certs; expiresAt: number } | null = null;

async function googleCerts(): Promise<Certs> {
  if (certsCache && certsCache.expiresAt > Date.now()) return certsCache.certs;
  const response = await fetch("https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com");
  if (!response.ok) throw new Error("Could not load sign-in keys.");
  const certs = (await response.json()) as Certs;
  const maxAge = Number(response.headers.get("cache-control")?.match(/max-age=(\d+)/)?.[1] || 3600);
  certsCache = { certs, expiresAt: Date.now() + maxAge * 1000 };
  return certs;
}

function decodePart(part: string) {
  try {
    return JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;
  } catch {
    throw new Error("Invalid staff token.");
  }
}

export async function verifyFirebaseIdToken(token: string, projectId: string): Promise<TokenPayload> {
  const [headerPart, payloadPart, signature] = token.split(".");
  if (!headerPart || !payloadPart || !signature) throw new Error("Invalid staff token.");
  const header = decodePart(headerPart);
  if (header.alg !== "RS256" || typeof header.kid !== "string") throw new Error("Invalid staff token.");
  const cert = (await googleCerts())[header.kid];
  if (!cert) throw new Error("Invalid staff token.");
  const verifier = createVerify("RSA-SHA256");
  verifier.update(`${headerPart}.${payloadPart}`);
  verifier.end();
  if (!verifier.verify(cert, signature, "base64url")) throw new Error("Invalid staff token.");

  const payload = decodePart(payloadPart) as TokenPayload;
  const now = Math.floor(Date.now() / 1000);
  if (!projectId || payload.aud !== projectId || payload.iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error("Invalid staff token.");
  }
  if (!payload.sub || typeof payload.exp !== "number" || payload.exp < now) throw new Error("Staff sign-in expired.");
  if (typeof payload.iat !== "number" || payload.iat > now + 60) throw new Error("Invalid staff token.");
  return payload;
}
