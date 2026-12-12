// The few pieces of Cloudflare D1 and Web Crypto the visitor counter uses.
import { env } from "cloudflare:workers";

export interface D1Result {
  results: Record<string, unknown>[];
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result[]>;
}

/** The VISITS database (aubetter-visits), or undefined when it isn't bound. */
export function visitsDb(): D1Database | undefined {
  return env.VISITS as D1Database | undefined;
}

export function randomHex(bytes: number): string {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(values, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
