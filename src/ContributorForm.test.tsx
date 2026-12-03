import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContributorForm from "./ContributorForm";

describe("Contributor registration", () => {
  it("requires a name and contact", () => {
    render(<ContributorForm />);

    expect(screen.getByLabelText("Name or alias *")).toBeRequired();

    expect(screen.getByLabelText("Nostr npub or email *")).toBeRequired();
  });

  it("supports multiple contribution categories", () => {
    render(<ContributorForm />);

    const developer = screen.getByRole("checkbox", {
      name: "Software development",
    });

    const artist = screen.getByRole("checkbox", {
      name: "Art and design",
    });

    fireEvent.click(developer);
    fireEvent.click(artist);

    expect(developer).toBeChecked();
    expect(artist).toBeChecked();
  });

  it("does not claim that a preview was delivered", () => {
    render(<ContributorForm />);

    fireEvent.change(screen.getByLabelText("Name or alias *"), {
      target: { value: "Test contributor" },
    });

    fireEvent.change(screen.getByLabelText("Nostr npub or email *"), {
      target: { value: "test@example.com" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /preview registration/i,
      }),
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "No information has been transmitted.",
    );
  });
});
