import { describe, expect, it } from "vitest";
import { formstrConfig, getApplicationUrl } from "./formstr";

describe("Formstr application configuration", () => {
  it("keeps applications closed when disabled", () => {
    expect(
      getApplicationUrl({
        ...formstrConfig,
        enabled: false,
        applicationUrl: "https://formstr.app/",
      }),
    ).toBeNull();
  });

  it("accepts an enabled HTTPS application URL", () => {
    expect(
      getApplicationUrl({
        ...formstrConfig,
        enabled: true,
        applicationUrl: "https://formstr.app/",
      }),
    ).toBe("https://formstr.app/");
  });

  it.each([
    "",
    "invalid",
    "http://formstr.app/",
    "javascript:alert(1)",
    "https://user:password@formstr.app/",
  ])("rejects unsafe or invalid URL: %s", (applicationUrl) => {
    expect(
      getApplicationUrl({
        ...formstrConfig,
        enabled: true,
        applicationUrl,
      }),
    ).toBeNull();
  });
});
