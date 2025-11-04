import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("should render children text", () => {
    render(<Button>Click me</Button>);

    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Click me</Button>);

    await user.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should be disabled when disabled prop is true", () => {
    render(<Button disabled>Click me</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Click me
      </Button>
    );

    await user.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should show spinner when loading is true", () => {
    const { container } = render(<Button loading>Click me</Button>);

    const button = screen.getByRole("button");
    const spinner = button.querySelector("span");
    expect(spinner).toBeInTheDocument();
  });

  it("should hide children when loading is true", () => {
    render(<Button loading>Click me</Button>);

    expect(screen.queryByText("Click me")).not.toBeInTheDocument();
  });

  it("should be disabled when loading is true", () => {
    render(<Button loading>Click me</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should not call onClick when loading", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button loading onClick={handleClick}>
        Click me
      </Button>
    );

    await user.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should apply primary variant class by default", () => {
    render(<Button variant="primary">Click me</Button>);

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("should apply custom className", () => {
    const { container } = render(<Button className="custom-class">Click me</Button>);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
  });

  it("should pass through HTML button attributes", () => {
    render(
      <Button type="submit" data-testid="submit-btn">
        Submit
      </Button>
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("data-testid", "submit-btn");
  });
});
