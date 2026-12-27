import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("App", () => {
  it("renders the shop heading, services, contact details, and hours", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Welcome to Mutual/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Our Services" })).toBeInTheDocument();
    expect(screen.getByText("Oil Changes")).toBeInTheDocument();
    expect(screen.getByText("Hybrid Battery")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "(206) 877-3642" })).toHaveLength(2);
    expect(screen.getByRole("link", { name: "mutualautoservice@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:mutualautoservice@gmail.com",
    );
    expect(screen.getByRole("link", { name: /Google Maps/i })).toHaveAttribute(
      "href",
      "https://maps.app.goo.gl/y9jWs5M8vunfPdJ18",
    );
    expect(screen.getByRole("link", { name: /Apple Maps/i })).toHaveAttribute(
      "href",
      "https://maps.apple/p/pv02-vmLncj5Uv",
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("toggles the mobile navigation menu and closes it when a link is clicked", () => {
    render(<App />);

    const toggle = screen.getByRole("button", { name: "Open navigation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("Close navigation");
    const mobileNav = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(mobileNav).toBeInTheDocument();

    fireEvent.click(within(mobileNav).getByRole("link", { name: "Our Services" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
