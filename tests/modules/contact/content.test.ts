import { describe, expect, it } from "vitest";
import {
  contactPageContent,
  createAreaConsultationMessage,
  createEmailConsultationContent,
  createEquipmentConsultationMessage,
} from "@/modules/contact/content";

describe("contact page content", () => {
  it("provides a specific consultation message for each equipment type", () => {
    expect(contactPageContent.equipment).toHaveLength(4);
    expect(createEquipmentConsultationMessage("Freezer")).toContain(
      "service Freezer",
    );
  });

  it("provides complete email and area consultation copy", () => {
    const emailContent = createEmailConsultationContent();

    expect(emailContent.subject).toContain("Prima Cooler");
    expect(emailContent.body).toContain("Jenis unit:");
    expect(createAreaConsultationMessage()).toContain("area layanan");
  });
});
