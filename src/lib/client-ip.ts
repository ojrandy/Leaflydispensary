/**
 * The visitor's address, used only for rate limiting.
 * Which header holds it depends on the proxy, set by CLIENT_IP_HEADER:
 * "x-real-ip" (default, Nginx) or "x-forwarded-for" (cPanel).
 */
export function clientIp(header: (name: string) => string | null | undefined) {
  const name = process.env.CLIENT_IP_HEADER || "x-real-ip";
  // A forwarded list grows left to right, so only the last entry comes from our own proxy.
  return header(name)?.split(",").at(-1)?.trim() || "local";
}
