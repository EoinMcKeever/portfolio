import { expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";
const enquiry = {
  name: "  Alex ",
  email: "alex@example.org",
  reason: "Other",
  message: "A message for Eoin.",
  website: "",
};
it("normalises fields and accepts the boundary lengths", () => {
  expect(contactSchema.parse(enquiry).name).toBe("Alex");
  expect(
    contactSchema.safeParse({ ...enquiry, name: "a".repeat(100), message: "m".repeat(3000) })
      .success,
  ).toBe(true);
});
it.each([
  { email: "a@b" },
  { email: "a@example.org\nBcc: spam@example.org" },
  { message: "a".repeat(3001) },
  { message: "tiny" },
  { message: "test\0test again" },
  { website: "ad" },
  { other: 0 },
  { name: "A" },
  { name: "a".repeat(101) },
  { name: "A\nB" },
  { name: "ab\0cd" },
  { message: 42 },
  { reason: "Unknown" },
])("rejects invalid input %#", (bad) => {
  expect(contactSchema.safeParse({ ...enquiry, ...bad }).success).toBe(false);
});
