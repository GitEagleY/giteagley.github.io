import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent, act } from '@testing-library/react';
import { TutorialOverlay } from './TutorialOverlay';
import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';

describe('TutorialOverlay', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
    useGameStore.getState().setCurrentLevel(1);
    useGameStore.getState().closeTutorial();
  });

  it('does not render when tutorialOpen is false', () => {
    const { queryByRole } = render(<TutorialOverlay />);
    expect(queryByRole('region', { name: 'How to play tutorial' })).toBeNull();
  });

  it('steps through NEXT/BACK and completes on GOT IT!', () => {
    useGameStore.getState().openTutorial();
    const { getByText, queryByRole } = render(<TutorialOverlay />);

    expect(getByText('STEP 1/4')).toBeTruthy();
    expect(getByText('Inspect the Maze')).toBeTruthy();

    fireEvent.click(getByText('NEXT'));
    expect(getByText('STEP 2/4')).toBeTruthy();

    fireEvent.click(getByText('BACK'));
    expect(getByText('STEP 1/4')).toBeTruthy();

    fireEvent.click(getByText('NEXT'));
    fireEvent.click(getByText('NEXT'));
    expect(getByText('STEP 3/4')).toBeTruthy();

    fireEvent.click(getByText('NEXT'));
    expect(getByText('STEP 4/4')).toBeTruthy();

    fireEvent.click(getByText('GOT IT!'));
    expect(useGameStore.getState().tutorialOpen).toBe(false);
    expect(useProgressStore.getState().tutorialSeen).toBe(true);
    expect(queryByRole('region', { name: 'How to play tutorial' })).toBeNull();
  });

  it('closes and marks tutorialSeen when SKIP is clicked', () => {
    useGameStore.getState().openTutorial();
    const { getByText } = render(<TutorialOverlay />);

    fireEvent.click(getByText('SKIP'));
    expect(useGameStore.getState().tutorialOpen).toBe(false);
    expect(useProgressStore.getState().tutorialSeen).toBe(true);
  });

  it('auto-advances from Step 2 when a golden block is removed', () => {
    useGameStore.getState().openTutorial();
    const { getByText } = render(<TutorialOverlay />);

    fireEvent.click(getByText('NEXT'));
    expect(getByText('STEP 2/4')).toBeTruthy();

    act(() => {
      useGameStore.getState().removeBlock('removable-0');
    });

    expect(getByText('STEP 3/4')).toBeTruthy();
  });

  it('auto-completes on Step 4 when the ball is launched', () => {
    useGameStore.getState().openTutorial();
    const { getByText } = render(<TutorialOverlay />);

    fireEvent.click(getByText('NEXT'));
    fireEvent.click(getByText('NEXT'));
    fireEvent.click(getByText('NEXT'));
    expect(getByText('STEP 4/4')).toBeTruthy();

    act(() => {
      useGameStore.getState().startRoll();
    });

    expect(useGameStore.getState().tutorialOpen).toBe(false);
    expect(useProgressStore.getState().tutorialSeen).toBe(true);
  });

  it('renders a contextual NEW MECHANIC card when level.mechanicTip is present', () => {
    useGameStore.getState().openTutorial();
    const { getByText } = render(
      <TutorialOverlay
        level={{
          id: 2,
          name: 'Test',
          theme: 'meadow',
          parTime: 10,
          optimalRemovals: 1,
          solution: [],
          ballStart: [0, 2, 0],
          finishPosition: [0, 0.5, 4],
          blocks: [],
          timeLimit: 30,
          launchDirection: [0, 0, 1],
          description: '',
          mechanicTip: {
            id: 'curve',
            title: 'Smooth Curves',
            body: 'Rounded corners bend the ball smoothly.',
            hint: 'Try rolling!',
            icon: 'curve',
          },
        }}
      />
    );

    expect(getByText('NEW MECHANIC')).toBeTruthy();
    expect(getByText('Smooth Curves')).toBeTruthy();

    fireEvent.click(getByText('GOT IT!'));
    expect(useGameStore.getState().tutorialOpen).toBe(false);
    expect(useProgressStore.getState().seenTips).toContain('curve');
  });
});
