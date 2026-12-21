import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
test("homepage interests and project and collaboration actions", () => {
  window.history.replaceState({}, "", "/");
  render(<App />);
  expect(screen.getByText("Strathmore University")).toBeVisible();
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
    "Experience",
    "TafutaWorks",
    "Contact",
    "Home",
    "Projects",
  ]) {
    click(name);
    expect(window.location.pathname).toBe(
      name === "Home" ? "/" : "/" + name.toLowerCase(),
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  }
  for (const [name, count] of [
    ["Web", 2],
    ["Mobile", 1],
    ["Backend", 1],
    ["AI & data", 1],
    ["All", 5],
  ]) {
    fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getAllByRole("article")).toHaveLength(count);
  }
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
  const email = screen.getByLabelText("Email address");
  expect(email.validity.valid).toBe(false);
  fireEvent.input(email, { target: { value: "test@example.com" } });
  expect(button.form.checkValidity()).toBe(true);
  fireEvent.click(button);
  expect(screen.getByText(/Open email app/).href).toContain("A%20%26%20B");
  fireEvent.input(email, { target: { value: "changed@example.com" } });
  expect(screen.queryByLabelText("Email draft")).toBeNull();
});
