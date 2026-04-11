import { server } from "@/test/msw/server";
import "@testing-library/jest-dom/vitest";
import { createElement } from "react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";

vi.mock("next/image", () => ({
  default: ({ alt, src, unoptimized, ...props }) => {
    const resolvedSrc = typeof src === "string" ? src : src?.src || "";
    return createElement("img", { alt, src: resolvedSrc, ...props });
  },
}));

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});