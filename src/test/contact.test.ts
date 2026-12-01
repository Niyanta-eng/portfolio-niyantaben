import { describe, expect, it } from "vitest";

import { CONTACT_TO, contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Cloud Engineer role",
  message: "Hello, I would like to talk about a role.",
};

describe("Contact form delivery", () => {
  it("sends every message to her own inbox only", () => {
    expect(CONTACT_TO).toBe("niyanta.patoliya95@gmail.com");
  });

  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing or blank message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
  });

  it("rejects an invalid sender email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a message longer than 2000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});
