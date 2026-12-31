import { afterEach, describe, expect, it, vi } from "vitest";
import { clientIp } from "./client-ip";

const from = (headers: Record<string, string>) => clientIp((name) => headers[name]);

describe("clientIp", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reads x-real-ip by default", () => {
    expect(from({ "x-real-ip": "203.0.113.5", "x-forwarded-for": "198.51.100.1" })).toBe("203.0.113.5");
  });

  it("takes the last forwarded entry, so a visitor cannot choose their own", () => {
    vi.stubEnv("CLIENT_IP_HEADER", "x-forwarded-for");
    expect(from({ "x-forwarded-for": "1.2.3.4, 203.0.113.5" })).toBe("203.0.113.5");
  });

  it("falls back when the header is missing", () => {
    expect(from({})).toBe("local");
  });
});
