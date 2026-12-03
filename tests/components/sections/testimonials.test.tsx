import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Testimonials } from "@/components/sections/testimonials";
import { testimonials } from "@/modules/home/content";

describe("Testimonials", () => {
  it("renders each testimonial and its five-star rating", () => {
    const { container } = render(<Testimonials />);

    expect(container.querySelectorAll("blockquote")).toHaveLength(
      testimonials.length,
    );

    for (const testimonial of testimonials) {
      expect(screen.getByText(testimonial.name)).toBeInTheDocument();
      expect(screen.getByText(`“${testimonial.quote}”`)).toBeInTheDocument();
    }

    expect(screen.getAllByLabelText("5 bintang")).toHaveLength(
      testimonials.length,
    );
  });

  it("shows the configured review summary and consultation CTA", () => {
    render(<Testimonials />);

    expect(
      screen.getByLabelText("Rating 4.9 dari 500+ ulasan Google"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Konsultasi via WhatsApp" }),
    ).toHaveAttribute("href", expect.stringContaining("wa.me/6285718435169"));
  });
});
