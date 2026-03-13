import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallLabel } from "../ToolCallLabel";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

// ─── str_replace_editor ───────────────────────────────────────────────────────

test("shows 'Creating' label for str_replace_editor create command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/components/Button.jsx" },
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Creating Button.jsx")).toBeDefined();
});

test("shows 'Editing' label for str_replace_editor str_replace command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "2",
    toolName: "str_replace_editor",
    args: { command: "str_replace", path: "/App.jsx" },
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows 'Editing' label for str_replace_editor insert command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "3",
    toolName: "str_replace_editor",
    args: { command: "insert", path: "/lib/utils.ts" },
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Editing utils.ts")).toBeDefined();
});

test("shows 'Reading' label for str_replace_editor view command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "4",
    toolName: "str_replace_editor",
    args: { command: "view", path: "/styles/global.css" },
    result: "file content",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Reading global.css")).toBeDefined();
});

test("shows 'Reverting' label for str_replace_editor undo_edit command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "5",
    toolName: "str_replace_editor",
    args: { command: "undo_edit", path: "/App.jsx" },
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Reverting App.jsx")).toBeDefined();
});

// ─── file_manager ─────────────────────────────────────────────────────────────

test("shows 'Deleting' label for file_manager delete command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "6",
    toolName: "file_manager",
    args: { command: "delete", path: "/components/OldCard.jsx" },
    result: { success: true },
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Deleting OldCard.jsx")).toBeDefined();
});

test("shows 'Renaming' label for file_manager rename command", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "7",
    toolName: "file_manager",
    args: {
      command: "rename",
      path: "/components/Button.jsx",
      new_path: "/components/PrimaryButton.jsx",
    },
    result: { success: true },
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Renaming Button.jsx → PrimaryButton.jsx")).toBeDefined();
});

test("shows '…' for new filename when new_path is missing in rename", () => {
  const toolInvocation: ToolInvocation = {
    state: "call",
    toolCallId: "8",
    toolName: "file_manager",
    args: { command: "rename", path: "/App.jsx" },
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Renaming App.jsx → …")).toBeDefined();
});

// ─── Path handling ────────────────────────────────────────────────────────────

test("extracts filename from deeply nested path", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "9",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/src/components/ui/forms/Input.tsx" },
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Creating Input.tsx")).toBeDefined();
});

test("shows '…' placeholder when path is missing during partial-call", () => {
  const toolInvocation: ToolInvocation = {
    state: "partial-call",
    toolCallId: "10",
    toolName: "str_replace_editor",
    args: {},
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("Editing files…")).toBeDefined();
});

// ─── State / loading indicator ────────────────────────────────────────────────

test("shows green dot when state is result with a result value", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "11",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/App.jsx" },
    result: "OK",
  };
  const { container } = render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("shows spinner when state is call", () => {
  const toolInvocation: ToolInvocation = {
    state: "call",
    toolCallId: "12",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/App.jsx" },
  };
  const { container } = render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows spinner when state is partial-call", () => {
  const toolInvocation: ToolInvocation = {
    state: "partial-call",
    toolCallId: "13",
    toolName: "str_replace_editor",
    args: {},
  };
  const { container } = render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows spinner when state is result but result is null", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "14",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/App.jsx" },
    result: null,
  };
  const { container } = render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

// ─── Unknown tool fallback ────────────────────────────────────────────────────

test("falls back to raw tool name for unknown tools", () => {
  const toolInvocation: ToolInvocation = {
    state: "result",
    toolCallId: "15",
    toolName: "some_unknown_tool",
    args: {},
    result: "OK",
  };
  render(<ToolCallLabel toolInvocation={toolInvocation} />);
  expect(screen.getByText("some_unknown_tool")).toBeDefined();
});
