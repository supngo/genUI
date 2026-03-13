"use client";

import { Loader2 } from "lucide-react";
import type { ToolInvocation } from "ai";

function getFileName(path: string): string {
  return path.split("/").filter(Boolean).pop() || path;
}

export function getToolCallLabel(
  toolName: string,
  args: Record<string, unknown>
): string {
  const path = typeof args.path === "string" ? args.path : null;
  const filename = path ? getFileName(path) : "…";

  if (toolName === "str_replace_editor") {
    switch (args.command) {
      case "create":
        return `Creating ${filename}`;
      case "str_replace":
      case "insert":
        return `Editing ${filename}`;
      case "view":
        return `Reading ${filename}`;
      case "undo_edit":
        return `Reverting ${filename}`;
      default:
        return path ? `Editing ${filename}` : "Editing files…";
    }
  }

  if (toolName === "file_manager") {
    switch (args.command) {
      case "delete":
        return `Deleting ${filename}`;
      case "rename": {
        const newPath =
          typeof args.new_path === "string" ? args.new_path : null;
        const newFilename = newPath ? getFileName(newPath) : "…";
        return `Renaming ${filename} → ${newFilename}`;
      }
      default:
        return path ? `Managing ${filename}` : "Managing files…";
    }
  }

  return toolName;
}

interface ToolCallLabelProps {
  toolInvocation: ToolInvocation;
}

export function ToolCallLabel({ toolInvocation }: ToolCallLabelProps) {
  const { toolName, args, state } = toolInvocation;
  const isComplete =
    state === "result" &&
    "result" in toolInvocation &&
    toolInvocation.result != null;
  const label = getToolCallLabel(toolName, args as Record<string, unknown>);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
