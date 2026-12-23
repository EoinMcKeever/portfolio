// @vitest-environment jsdom
import { describe, afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm, Draft } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { getFeatured } from "@/data/projects";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("contact interactions", () => {
  it("keeps local drafts on device", async () => {
    const user = userEvent.setup();
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    render(<Draft />);
    await user.type(screen.getByLabelText("Message"), "A short question");
    await user.click(screen.getByRole("button", { name: "Copy message" }));
    expect(await navigator.clipboard.readText()).toBe("A short question");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("identifies missing fields and moves focus to the first error", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(screen.getByRole("button"));
    expect(screen.getAllByRole("alert")).toHaveLength(4);
    expect(document.activeElement?.getAttribute("name")).toBe("name");
  });
  it("preserves input on delivery failures and prevents resubmission while pending", async () => {
    const user = userEvent.setup();
    const mock = vi
      .fn()
      .mockResolvedValueOnce(Response.json({}, { status: 503 }))
      .mockResolvedValueOnce(Response.json({}, { status: 429 }));
    vi.stubGlobal("fetch", mock);
    render(<ContactForm />);
    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "alex@example.org");
    await user.selectOptions(screen.getByRole("combobox"), "Other");
    const msg = screen.getByLabelText("Message") as HTMLTextAreaElement;
    await user.type(msg, "Is this project available?");
    const button = screen.getByRole("button");
    await user.click(button);
    expect(screen.getByRole("status").textContent).toContain("couldn’t be confirmed");
    expect(msg.value).toBe("Is this project available?");
    await user.click(button);
    expect(screen.getByRole("status").textContent).toContain("Too many");
    let finish!: (r: Response) => void;
    mock.mockReturnValueOnce(
      new Promise<Response>((resolve) => {
        finish = resolve;
      }),
    );
    await user.dblClick(button);
    expect(button.hasAttribute("disabled")).toBe(true);
    expect(mock).toHaveBeenCalledTimes(3);
    finish(Response.json({ code: "ACCEPTED" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("accepted"));
    expect(msg.value).toBe("");
  });
});
it("combines and resets project filters when another project is available", async () => {
  const user = userEvent.setup();
  const main = getFeatured();
  render(
    <Gallery
      items={[
        main,
        {
          ...main,
          slug: "example",
          title: "Test fixture",
          category: "Software",
          stack: ["Python"],
        },
      ]}
    />,
  );
  await user.selectOptions(screen.getByLabelText("Technology"), "Python");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  await user.selectOptions(screen.getByLabelText("Category"), "DevOps");
  expect(screen.getByRole("status").textContent).toMatch(/No projects/);
  await user.click(screen.getByText("Reset filters"));
  expect(screen.getAllByRole("article")).toHaveLength(2);
});
