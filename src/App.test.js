import { render, screen, fireEvent } from "@testing-library/react";
import { storyTime } from "./components/Cinematic";
import App from "./App";
test("activity fails gracefully and caches verified pushes after retry", async () => {
  const original = global.fetch;
  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          type: "PushEvent",
          repo: { name: "OtingaMark/Kifuko" },
          payload: { head: "a".repeat(40) },
          created_at: "2026-12-22T00:00:00Z",
          id: "example",
        },
      ],
    });
  try {
    window.history.replaceState({}, "", "/building");
    render(<App />);
    fireEvent.click(screen.getByText("Load recent pushes"));
    fireEvent.click(await screen.findByText("Retry"));
    expect(await screen.findByText(/aaaaaaa/)).toBeVisible();
    fireEvent.click(screen.getByRole("link", { name: "About" }));
    fireEvent.click(screen.getByRole("link", { name: "Currently Building" }));
    fireEvent.click(screen.getByText("Load recent pushes"));
    expect(await screen.findByText(/aaaaaaa/)).toBeVisible();
    expect(global.fetch).toHaveBeenCalledTimes(2);
  } finally {
    global.fetch = original;
  }
});
test("all public downloads contain PDF data", () => {
  const fs = require("fs");
  const path = require("path");
  for (const name of [
    "Mark-Otinga-CV.pdf",
    "Forage-Startup-Simulation.pdf",
    "Walmart-Advanced-Software-Engineering.pdf",
  ]) {
    const data = fs.readFileSync(path.join(process.cwd(), "public", name));
    expect(data.subarray(0, 5).toString()).toBe("%PDF-");
  }
});
test("navigation updates the document and exposes a skip target", () => {
  const meta = document.createElement("meta");
  meta.name = "description";
  document.head.appendChild(meta);
  window.history.replaceState({}, "", "/");
  render(<App />);
  expect(screen.getByText("Skip to content")).toHaveAttribute(
    "href",
    "#content",
  );
  expect(screen.getByRole("main")).toHaveAttribute("id", "content");
  fireEvent.click(
    screen.getByRole("link", { name: "Project details for CommentIQ" }),
  );
  expect(document.title).toMatch(/^CommentIQ/);
  expect(meta.content).toContain("ForgeHacks");
  meta.remove();
});
test("hackathons ask for dates and startup discussions accept an idea without a budget", () => {
  window.history.replaceState({}, "", "/collaborate");
  render(<App />);
  const select = screen.getByLabelText("Preferred collaboration type");
  fireEvent.change(select, { target: { value: "Hackathon participation" } });
  expect(screen.getByLabelText(/Expected timeline/)).not.toBeRequired();
  expect(screen.queryByLabelText(/Budget range/)).toBeNull();
  fireEvent.change(select, {
    target: { value: "Startup and innovation discussion" },
  });
  expect(screen.getByLabelText("Subject")).toBeRequired();
  expect(screen.queryByLabelText(/Expected timeline/)).toBeNull();
});
test("TafutaWorks supports submissions and partnership enquiries", () => {
  window.history.replaceState({}, "", "/tafutaworks");
  render(<App />);
  expect(screen.getByText(/Watch TafutaWorks/)).toHaveAttribute(
    "href",
    "https://www.youtube.com/@TafutaWorks",
  );
  expect(screen.getByText(/Email a submission/).href).toContain(
    "mailto:otingamark@gmail.com",
  );
  fireEvent.click(screen.getByText("Propose a partnership"));
  expect(screen.getByLabelText("Project title")).toHaveValue(
    "TafutaWorks partnership",
  );
});
test("Walmart and startup simulations have separate Forage certificates", () => {
  window.history.replaceState({}, "", "/experience");
  render(<App />);
  expect(screen.getByAltText(/Forage certificate of completion/)).toBeVisible();
  expect(screen.getAllByText("23 December 2026")).toHaveLength(2);
  expect(
    screen.getByRole("link", { name: /View Walmart certificate/ }),
  ).toHaveAttribute("href", "/Walmart-Advanced-Software-Engineering.pdf");
  expect(
    screen.getByRole("link", { name: /Download Advanced Software/ }),
  ).toHaveAttribute("download");
  expect(
    screen.getByRole("link", { name: /View Forage certificate/ }),
  ).toHaveAttribute("href", "/Forage-Startup-Simulation.pdf");
});
test("homepage interests and project and collaboration actions", () => {
  window.history.replaceState({}, "", "/");
  render(<App />);
  expect(screen.getByText("Strathmore University")).toBeVisible();
  const cv = screen.getByRole("link", { name: "Download CV" });
  expect(cv).toHaveAttribute("download");
  expect(cv).toHaveAttribute("href", "/Mark-Otinga-CV.pdf");
  expect(screen.getAllByRole("button", { name: /^Enlarge / })).toHaveLength(5);
  expect(screen.getByText("Kifuko").closest("article")).toHaveTextContent(
    "In development",
  );
  for (const [name, copy] of [
    ["AI & data", /CatBoost.*HealthAware/],
    ["Quality assurance", /reproduce bugs/],
    ["Software", /savings pockets/],
  ]) {
    const button = screen.getByRole("button", { name });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(copy)).toBeVisible();
  }
  fireEvent.click(screen.getByText("View My Projects"));
  expect(window.location.pathname).toBe("/projects");
  fireEvent.click(screen.getByText("Home"));
  fireEvent.click(screen.getByText("Work With Me"));
  expect(screen.getByLabelText("Project title")).toBeVisible();
});
test("menu, page navigation and project filters", () => {
  window.history.replaceState({}, "", "/");
  render(<App />);
  const click = (name) => fireEvent.click(screen.getByRole("link", { name }));
  fireEvent.click(screen.getByLabelText("Open navigation"));
  fireEvent.keyDown(screen.getByLabelText("Close navigation"), {
    key: "Escape",
  });
  expect(screen.getByLabelText("Open navigation")).toHaveFocus();
  for (const name of [
    "About",
    "Skills",
    "Credentials",
    "Currently Building",
    "TafutaWorks",
    "Contact",
    "Home",
    "Work",
  ]) {
    click(name);
    expect(window.location.pathname).toBe(
      {
        Home: "/",
        Credentials: "/experience",
        Work: "/projects",
        "Currently Building": "/building",
      }[name] || "/" + name.toLowerCase(),
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  }
  for (const [name, count] of [
    ["Featured", 6],
    ["Computer Graphics", 1],
    ["Web Development", 5],
    ["Mobile Development", 4],
    ["Backend Engineering", 5],
    ["AI & Machine Learning", 3],
    ["Experiments & Coursework", 10],
    ["All", 17],
  ]) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getAllByRole("article")).toHaveLength(count);
  }
});
test("catalogue uses current repositories, status labels and combined filters", () => {
  window.history.replaceState({}, "", "/projects");
  render(<App />);
  for (const [name, repo] of [
    ["ConnectU", "ConnectU-Full"],
    ["SkillX", "skillx"],
    ["HealthAware", "SemProject_MLEngine"],
    ["Kifuko", "Kifuko"],
  ]) {
    const link = screen.getByRole("link", { name: "GitHub for " + name });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/OtingaMark/" + repo,
    );
    expect(link.closest("article")).toHaveTextContent(
      name === "Kifuko" ? "In development" : "Completed",
    );
  }
  expect(screen.getByText("development2")).toHaveAttribute(
    "href",
    "https://github.com/OtingaMark/skillx/tree/development2",
  );
  fireEvent.change(screen.getByLabelText("Technology"), {
    target: { value: "Firebase" },
  });
  expect(screen.getAllByRole("article")).toHaveLength(2);
  fireEvent.click(
    screen.getByRole("button", { name: "AI & Machine Learning" }),
  );
  expect(screen.getByRole("status")).toHaveTextContent("No projects");
  fireEvent.click(screen.getByText("Clear filters"));
  expect(screen.getAllByRole("article")).toHaveLength(17);
});
test("CommentIQ links to the ForgeHacks case study from the catalogue and About", () => {
  window.history.replaceState({}, "", "/projects");
  render(<App />);
  fireEvent.change(screen.getByLabelText("Technology"), {
    target: { value: "Gemini AI" },
  });
  expect(screen.getByRole("article")).toHaveTextContent(
    "ForgeHacks submission completed · Prototype",
  );
  fireEvent.click(
    screen.getByRole("link", { name: "Project details for CommentIQ" }),
  );
  expect(screen.getByText(/154 automated test passes/)).toBeVisible();
  expect(screen.getByText(/Watch the ForgeHacks demo/)).toHaveAttribute(
    "href",
    "https://youtu.be/NIYLmnUCRTQ",
  );
  expect(screen.getByText("Planned work")).toBeVisible();
  fireEvent.click(screen.getByText("About"));
  fireEvent.click(screen.getByText(/Project details/));
  expect(window.location.pathname).toBe("/projects/commentiq");
});
test("networking inquiries omit project fields and clear old drafts when switching intent", () => {
  window.history.replaceState({}, "", "/collaborate");
  render(<App />);
  const choice = screen.getByLabelText("Preferred collaboration type");
  fireEvent.change(choice, { target: { value: "Networking" } });
  expect(screen.queryByLabelText(/Expected timeline/)).toBeNull();
  for (const [key, value] of Object.entries({
    "Full name": "Example",
    "Email address": "test@example.org",
    Subject: "Meet up",
    Message: "Let's discuss Kotlin.",
  })) {
    fireEvent.input(screen.getByLabelText(key), { target: { value } });
  }
  fireEvent.click(screen.getByText("Prepare email"));
  expect(screen.getByLabelText("Email draft").value).toContain("Networking");
  fireEvent.change(choice, { target: { value: "Technical collaboration" } });
  expect(screen.queryByLabelText("Email draft")).toBeNull();
  expect(screen.getByLabelText(/Expected timeline/)).not.toBeRequired();
});
test("draft validates fields, escapes email content and resets after edits", () => {
  window.history.replaceState({}, "", "/collaborate?topic=TafutaWorks");
  render(<App />);
  const button = screen.getByText("Prepare email");
  expect(button.form.checkValidity()).toBe(false);
  expect(screen.getByLabelText("Project title")).toHaveValue(
    "TafutaWorks partnership",
  );
  for (const input of button.form.querySelectorAll("[required]")) {
    fireEvent.input(input, {
      target: {
        value: input.options
          ? input.options[1].value
          : input.type === "email"
            ? "invalid"
            : "A & B",
      },
    });
  }
  const url = screen.getByLabelText(/Repository or reference/);
  fireEvent.input(url, { target: { value: "ftp://example.org" } });
  expect(url.checkValidity()).toBe(false);
  fireEvent.input(url, { target: { value: "https://example.org/issues/1" } });
  expect(url.checkValidity()).toBe(true);
  const email = screen.getByLabelText("Email address");
  expect(email.validity.valid).toBe(false);
  fireEvent.input(email, { target: { value: "test@example.com" } });
  expect(button.form.checkValidity()).toBe(true);
  fireEvent.click(button);
  expect(screen.getByText(/Open email app/).href).toContain("A%20%26%20B");
  fireEvent.input(email, { target: { value: "changed@example.com" } });
  expect(screen.queryByLabelText("Email draft")).toBeNull();
});

test("graphics controller follows the original story clock", () => {
  expect(storyTime(95)).toBe(30);
  expect(storyTime(115)).toBe(37.5);
  expect(storyTime(150)).toBe(60);
  window.history.replaceState({}, "", "/projects/chickenvillage-3d");
  render(<App />);
  fireEvent.change(screen.getByRole("slider"), { target: { value: "115" } });
  expect(screen.getByText(/37.5s/)).toBeVisible();
});

test("the journal leads to Kifuko and distinguishes the unit test from console scenarios", () => {
  window.history.replaceState({}, "", "/building");
  render(<App />);
  expect(screen.getByText(/Current engineering focus/)).toBeVisible();
  expect(screen.queryByText("CommentIQ")).toBeNull();
  fireEvent.click(screen.getByText("Read the case study →"));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Kifuko");
  expect(screen.getByText("xUnit test")).toHaveAttribute(
    "href",
    expect.stringContaining("UnitTest1.cs"),
  );
  expect(screen.getByText("Proposed next steps")).toBeVisible();
});
