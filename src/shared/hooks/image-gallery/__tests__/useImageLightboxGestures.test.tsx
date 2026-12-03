// @vitest-environment jsdom

import { useRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useImageLightboxGestures } from "../useImageLightboxGestures.hook";

function ViewerViewport() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const { viewportHandlers } = useImageLightboxGestures({
    enabled: true,
    viewportRef,
    onSwipe: () => {},
  });

  return (
    <div ref={viewportRef} data-testid="viewport" {...viewportHandlers}>
      <button type="button" aria-label="Previous image">
        <svg data-testid="previous-icon" />
      </button>
      <button type="button" aria-label="Next image">
        <svg data-testid="next-icon" />
      </button>
    </div>
  );
}

it("captures gestures on the image viewport and leaves navigation buttons clickable", () => {
  render(<ViewerViewport />);
  const viewport = screen.getByTestId("viewport");
  const capture = vi.fn();
  viewport.setPointerCapture = capture;

  fireEvent.pointerDown(screen.getByTestId("previous-icon"));
  fireEvent.pointerDown(screen.getByTestId("next-icon"));
  expect(capture).not.toHaveBeenCalled();

  fireEvent.pointerDown(viewport);
  expect(capture).toHaveBeenCalledOnce();
});
