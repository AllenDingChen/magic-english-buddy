import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ImageChoice } from '@/components/quiz/ImageChoice';
import { ttsService } from '@/services/ttsService';
import type { QuizItem } from '@/db';

const sampleQuestion: QuizItem = {
  id: 'l1_001_q1',
  type: 'image_choice',
  question: 'What color is the apple?',
  options: [
    { image: '🔴', value: 'red', text: 'Red' },
    { image: '🔵', value: 'blue', text: 'Blue' },
  ],
  correctAnswer: 'red',
};

describe('ImageChoice auto-read without giant 听题目 button', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('auto-reads the question immediately on mount and removes the giant 听题目 button', async () => {
    const speakSpy = vi.spyOn(ttsService, 'speak').mockResolvedValue();

    render(
      <ImageChoice
        question={sampleQuestion}
        onAnswer={() => undefined}
        onHint={() => undefined}
      />
    );

    expect(speakSpy).toHaveBeenCalledWith('What color is the apple?', { owner: 'quiz' });
    expect(screen.queryByRole('button', { name: /听题目/ })).not.toBeInTheDocument();

    const replayBtn = await screen.findByRole('button', { name: 'Replay question' });
    await vi.waitFor(() => expect(replayBtn).not.toBeDisabled());
    fireEvent.click(replayBtn);
    expect(speakSpy).toHaveBeenCalledTimes(2);
  });
});
