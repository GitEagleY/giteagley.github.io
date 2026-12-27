import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { ErrorScreen } from './ErrorScreen';
import { CrackedVoxelArt } from './ErrorIllustrations';

describe('ErrorScreen', () => {
  it('renders error code badge, title, description, and handles action clicks', () => {
    const onRetry = vi.fn();
    const onMenu = vi.fn();

    const { getByRole, getByText, queryByText } = render(
      <ErrorScreen
        code="E-3D"
        title="3D Renderer Error"
        description="Something went wrong in the 3D scene."
        illustration={<CrackedVoxelArt />}
        actions={[
          { label: 'Retry', variant: 'primary', onClick: onRetry },
          { label: 'Back to Menu', variant: 'secondary', onClick: onMenu },
        ]}
      />
    );

    expect(getByRole('alert')).toBeTruthy();
    expect(getByText('ERR // E-3D')).toBeTruthy();
    expect(getByText('3D Renderer Error')).toBeTruthy();
    expect(getByText('Something went wrong in the 3D scene.')).toBeTruthy();
    expect(queryByText('Technical Details')).toBeNull();

    fireEvent.click(getByText('Retry'));
    fireEvent.click(getByText('Back to Menu'));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onMenu).toHaveBeenCalledTimes(1);
  });

  it('renders collapsible Technical Details when provided', () => {
    const { getByText } = render(
      <ErrorScreen
        code="E-APP"
        title="System Crash"
        description="Fatal error occurred."
        illustration={<CrackedVoxelArt />}
        technicalDetails="TypeError: Boom"
        actions={[{ label: 'Reload', variant: 'primary', onClick: () => {} }]}
      />
    );

    expect(getByText('Technical Details')).toBeTruthy();
    expect(getByText('TypeError: Boom')).toBeTruthy();
  });
});
