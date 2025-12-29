import { describe, expect, it } from "vitest";
import { isWhatsAppConfigured } from "./whatsapp";

describe("WhatsApp integration", () => {
  it("should check if WhatsApp is configured", () => {
    const configured = isWhatsAppConfigured();
    expect(typeof configured).toBe("boolean");
  });

  it("should handle missing credentials gracefully", () => {
    // This test verifies that the function doesn't throw when credentials are missing
    const result = isWhatsAppConfigured();
    expect(result).toBe(false); // Should be false since we don't have env vars set
  });
});
