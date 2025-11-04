import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PasswordField } from "./PasswordField";

describe("PasswordField", () => {
  it("should render password input field", () => {
    render(<PasswordField placeholder="Enter password" name="password" />);

    const input = screen.getByPlaceholderText("Enter password");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("type", "password");
  });

  it("should render label when provided", () => {
    render(<PasswordField label="Password" name="password" />);

    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("should not render label when not provided", () => {
    render(<PasswordField placeholder="Enter password" name="password" />);

    expect(screen.queryByRole("label")).not.toBeInTheDocument();
  });

  it("should associate label with input using htmlFor", () => {
    render(<PasswordField label="Password" id="password-input" />);

    const label = screen.getByText("Password");
    const input = screen.getByLabelText("Password");

    expect(label).toHaveAttribute("for", "password-input");
    expect(input).toHaveAttribute("id", "password-input");
  });

  it("should use name as id when id is not provided", () => {
    render(<PasswordField label="Password" name="password" />);

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("id", "password");
  });

  it("should allow user to type password", async () => {
    const user = userEvent.setup();
    render(<PasswordField placeholder="Enter password" name="password" />);

    const input = screen.getByPlaceholderText("Enter password");
    await user.type(input, "Test1234!");

    expect(input).toHaveValue("Test1234!");
  });

  it("should render toggle visibility button", () => {
    render(<PasswordField label="Password" name="password" />);

    const toggleButton = screen.getByRole("button", { name: "Show password" });
    expect(toggleButton).toBeInTheDocument();
  });

  it("should toggle password visibility when button is clicked", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Password" name="password" />);

    const input = screen.getByLabelText("Password");
    const toggleButton = screen.getByRole("button", { name: "Show password" });

    expect(input).toHaveAttribute("type", "password");

    await user.click(toggleButton);

    expect(input).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Hide password" })).toBeInTheDocument();

    await user.click(toggleButton);

    expect(input).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Show password" })).toBeInTheDocument();
  });

  it("should display error message when error prop is provided", () => {
    render(<PasswordField label="Password" name="password" error="Password is required." />);

    expect(screen.getByText("Password is required.")).toBeInTheDocument();
  });

  it("should set aria-invalid when error is provided", () => {
    render(<PasswordField label="Password" name="password" error="Password is required." />);

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("should not set aria-invalid when no error", () => {
    render(<PasswordField label="Password" name="password" />);

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("aria-invalid", "false");
  });

  it("should associate error message with input using aria-describedby", () => {
    render(
      <PasswordField
        label="Password"
        id="password-input"
        error="Password is required."
      />
    );

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("aria-describedby", "password-input-error");

    const errorMessage = screen.getByText("Password is required.");
    expect(errorMessage).toHaveAttribute("id", "password-input-error");
  });

  it("should forward ref to input element", () => {
    const ref = vi.fn();
    render(<PasswordField ref={ref} label="Password" name="password" />);

    expect(ref).toHaveBeenCalled();
    expect(ref.mock.calls[0][0]).toBeInstanceOf(HTMLInputElement);
  });

  it("should pass through HTML input attributes", () => {
    render(
      <PasswordField
        label="Password"
        name="password"
        placeholder="Enter password"
        required
        autoComplete="current-password"
      />
    );

    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("placeholder", "Enter password");
    expect(input).toHaveAttribute("required");
    expect(input).toHaveAttribute("autocomplete", "current-password");
  });

  it("should apply custom className to input", () => {
    render(<PasswordField className="custom-class" label="Password" name="password" />);

    const input = screen.getByLabelText("Password");
    expect(input).toHaveClass("custom-class");
  });

  it("should handle onChange event", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<PasswordField label="Password" name="password" onChange={handleChange} />);

    const input = screen.getByLabelText("Password");
    await user.type(input, "test");

    expect(handleChange).toHaveBeenCalled();
  });

  it("should show placeholder text when error is not present", () => {
    const { container } = render(<PasswordField label="Password" name="password" />);

    const errorSpan = container.querySelector("span");
    expect(errorSpan).toHaveStyle({ visibility: "hidden" });
    expect(errorSpan).toHaveTextContent("Placeholder");
  });

  it("should show error text when error is present", () => {
    const { container } = render(
      <PasswordField label="Password" name="password" error="Password is required." />
    );

    const errorSpan = container.querySelector("span");
    expect(errorSpan).toHaveStyle({ visibility: "visible" });
    expect(errorSpan).toHaveTextContent("Password is required.");
  });
});
