import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { useRef } from 'react';
import { useFocusTrap } from './useFocusTrap';

function DialogFixture({ onEscape }: { onEscape: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  useFocusTrap({ containerRef, initialFocusRef: firstRef, onEscape });

  return (
    <div ref={containerRef} role="dialog" aria-modal="true">
      <button ref={firstRef} type="button">First</button>
      <button type="button">Second</button>
    </div>
  );
}

describe('useFocusTrap', () => {
  it('focuses initial element and wraps Tab/Shift+Tab inside dialog', () => {
    const { getByText } = render(<DialogFixture onEscape={() => {}} />);
    const first = getByText('First');
    const second = getByText('Second');

    expect(document.activeElement).toBe(first);

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(second);

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(first);
  });

  it('calls onEscape when Escape key is pressed', () => {
    const onEscape = vi.fn();
    render(<DialogFixture onEscape={onEscape} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onEscape).toHaveBeenCalledTimes(1);
  });
});
