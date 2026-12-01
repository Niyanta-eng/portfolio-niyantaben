import { describe, expect, it } from "vitest";

import { PROJECTS } from "@/data/profile";

const byTitle = (title: string) => PROJECTS.find((p) => p.title === title);

describe("Portfolio projects", () => {
  it("lists Cloud Engineer IHK as in progress with a GitHub link", () => {
    const p = byTitle("Cloud Engineer IHK");

    expect(p).toBeDefined();
    expect(p?.inProgress).toBe(true);
    expect(p?.link).toMatch(/^https:\/\/github\.com\//);
  });

  it("lists Terraform + AWS as completed with its repository link", () => {
    const p = byTitle("Terraform + AWS Project");

    expect(p?.inProgress).toBeUndefined();
    expect(p?.link).toBe("https://github.com/Niyanta-cloud/AWS-Serverless-Order-Management-System");
  });
});
