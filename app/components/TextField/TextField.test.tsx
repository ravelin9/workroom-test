import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("should render input field", () => {
    render(<TextField placeholder="Enter text" />);

    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("should render label when provided", () => {
    render(<TextField label="Email" name="email" />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("should not render label when not provided", () => {
    render(<TextField placeholder="Enter text" />);

    expect(screen.queryByRole("label")).not.toBeInTheDocument();
  });

  it("should associate label with input using htmlFor", () => {
    render(<TextField label="Email" id="email-input" />);

    const label = screen.getByText("Email");
    const input = screen.getByLabelText("Email");

    expect(label).toHaveAttribute("for", "email-input");
    expect(input).toHaveAttribute("id", "email-input");
  });

  it("should use name as id when id is not provided", () => {
    render(<TextField label="Email" name="email" />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("id", "email");
  });

  it("should allow user to type text", async () => {
    const user = userEvent.setup();
    render(<TextField placeholder="Enter text" />);

    const input = screen.getByPlaceholderText("Enter text");
    await user.type(input, "Hello World");

    expect(input).toHaveValue("Hello World");
  });

  it("should display error message when error prop is provided", () => {
    render(<TextField label="Email" error="Email is required." />);

    expect(screen.getByText("Email is required.")).toBeInTheDocument();
  });

  it("should set aria-invalid when error is provided", () => {
    render(<TextField label="Email" name="email" error="Email is required." />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("should not set aria-invalid when no error", () => {
    render(<TextField label="Email" name="email" />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "false");
  });

  it("should associate error message with input using aria-describedby", () => {
    render(<TextField label="Email" id="email-input" error="Email is required." />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-describedby", "email-input-error");

    const errorMessage = screen.getByText("Email is required.");
    expect(errorMessage).toHaveAttribute("id", "email-input-error");
  });

  it("should forward ref to input element", () => {
    const ref = vi.fn();
    render(<TextField ref={ref} label="Email" />);

    expect(ref).toHaveBeenCalled();
    expect(ref.mock.calls[0][0]).toBeInstanceOf(HTMLInputElement);
  });

  it("should pass through HTML input attributes", () => {
    render(
      <TextField
        label="Email"
        name="email"
        type="email"
        placeholder="Enter email"
        required
        autoComplete="email"
      />
    );

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("placeholder", "Enter email");
    expect(input).toHaveAttribute("required");
    expect(input).toHaveAttribute("autocomplete", "email");
  });

  it("should apply custom className to input", () => {
    render(<TextField className="custom-class" label="Email" name="email" />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveClass("custom-class");
  });

  it("should handle onChange event", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<TextField label="Email" name="email" onChange={handleChange} />);

    const input = screen.getByLabelText("Email");
    await user.type(input, "test");

    expect(handleChange).toHaveBeenCalled();
  });

  it("should show placeholder text when error is not present", () => {
    const { container } = render(<TextField label="Email" name="email" />);

    const errorSpan = container.querySelector('span');
    expect(errorSpan).toHaveStyle({ visibility: "hidden" });
    expect(errorSpan).toHaveTextContent("Placeholder");
  });

  it("should show error text when error is present", () => {
    const { container } = render(<TextField label="Email" error="Email is required." />);

    const errorSpan = container.querySelector('span');
    expect(errorSpan).toHaveStyle({ visibility: "visible" });
    expect(errorSpan).toHaveTextContent("Email is required.");
  });
});
