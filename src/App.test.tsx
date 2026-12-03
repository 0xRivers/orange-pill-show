import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
describe("OPS landing page", () => {
  it("provides navigable sections and an honest application status", () => {
    render(<App />);
    expect(
      screen.getAllByRole("img", { name: "Orange Pill Show" }),
    ).toHaveLength(2);
    expect(screen.getByText("THE SHOW MUST GO ON")).toBeVisible();
    expect(
      screen.queryByText(/Build first\. Broadcast later\./i),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "GATEKEEPERS.",
    );
    expect(screen.getByText(/Applications are not open yet/)).toBeVisible();
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href")!;
      if (href.startsWith("#") && href !== "#")
        expect(document.getElementById(href.slice(1))).not.toBeNull();
    }
    expect(
      screen.queryByRole("button", { name: /pay|send sats|apply/i }),
    ).not.toBeInTheDocument();
  });
});
