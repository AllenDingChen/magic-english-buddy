import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render } from '@testing-library/react';
import ReaderPage from '@/pages/ReaderPage';
import { db } from '@/db';
import { l1Stories } from '@/data/stories/l1';
import { ttsService } from '@/services/ttsService';

describe('ReaderPage simplified child-friendly interactions', () => {
  beforeEach(async () => {
    vi.restoreAllMocks();
    await db.stories.clear();
    await db.stories.put(l1Stories[0]!);
  });

  const renderLesson = (storyId = 'l1_001') =>
    render(
      <MemoryRouter initialEntries={[`/reader/${storyId}`]}>
        <Routes>
          <Route path="/reader/:storyId" element={<ReaderPage />} />
          <Route path="/map" element={<div>Map</div>} />
          <Route path="/quiz/:storyId" element={<div>Quiz</div>} />
        </Routes>
      </MemoryRouter>
    );

  it('renders picture-book diagrams and Easy English guides without shadowing clutter', async () => {
    renderLesson();

    expect(await screen.findByRole('heading', { name: 'The Magic Apple' })).toBeInTheDocument();
    expect(screen.getByTestId('scene-illustration-l1_001_p1')).toBeInTheDocument();
    expect(screen.getByTestId('scene-illustration-l1_001_p2')).toBeInTheDocument();
    expect(screen.getByTestId('english-guide-l1_001_p2')).toHaveTextContent(
      'It was not a tiny apple. It was super large, and bright like a little star!'
    );
    expect(screen.queryByRole('button', { name: /跟读/ })).not.toBeInTheDocument();
  });

  it('plays an individual line directly and supports single-line loop and continuous loop', async () => {
    const speakSegmentsSpy = vi
      .spyOn(ttsService, 'speakSegments')
      .mockImplementation(() => new Promise(() => undefined));
    const setLoopSpy = vi.spyOn(ttsService, 'setLoop');

    renderLesson();
    await screen.findByRole('heading', { name: 'The Magic Apple' });

    // Direct play on line 2 ("The apple was very big and shiny.", offset = 9 words from line 1)
    fireEvent.click(screen.getByRole('button', { name: '播放第 2 句' }));
    expect(speakSegmentsSpy).toHaveBeenLastCalledWith(
      ['The apple was very big and shiny.'],
      expect.objectContaining({
        owner: 'reader',
        loop: false,
        wordIndexOffset: 9,
      })
    );

    // Toggle single-line loop on line 3 -> immediately plays line 3 with loop: true (offset = 9 + 7 = 16)
    fireEvent.click(screen.getByRole('button', { name: '循环第 3 句' }));
    expect(screen.getByRole('button', { name: '循环第 3 句' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(speakSegmentsSpy).toHaveBeenLastCalledWith(
      ['A little rabbit found the apple.'],
      expect.objectContaining({
        owner: 'reader',
        loop: true,
        wordIndexOffset: 16,
      })
    );

    // Enable full-story loop and trigger continuous play
    fireEvent.click(screen.getByRole('button', { name: /全文循环/ }));
    expect(screen.getByRole('button', { name: /全文循环/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    fireEvent.click(screen.getByRole('button', { name: '连续播放' }));
    expect(speakSegmentsSpy).toHaveBeenLastCalledWith(
      l1Stories[0]!.content.map(p => p.text),
      expect.objectContaining({
        owner: 'reader',
        loop: true,
      })
    );
    expect(setLoopSpy).toBeDefined();
  });

  it('expands contextual word meaning inline under the sentence and pronounces the word', async () => {
    const speakWordSpy = vi.spyOn(ttsService, 'speakWord').mockResolvedValue();

    renderLesson();
    await screen.findByRole('heading', { name: 'The Magic Apple' });

    fireEvent.click(screen.getByRole('button', { name: '查询单词 there' }));

    const card = await screen.findByTestId('inline-word-meaning');
    expect(card).toHaveTextContent('there was');
    expect(card).toHaveTextContent('有（和 was 连用）');
    expect(speakWordSpy).toHaveBeenCalledWith('there');

    // Tapping close dismisses the inline card cleanly
    fireEvent.click(screen.getByRole('button', { name: '关闭' }));
    await waitFor(() => {
      expect(screen.queryByTestId('inline-word-meaning')).not.toBeInTheDocument();
    });
  });

  it('auto-plays lesson content immediately on open and renders vivid guides for challenge lessons like l1_c04 (听力达人)', async () => {
    const listeningPro = l1Stories.find(s => s.id === 'l1_c04')!;
    await db.stories.put(listeningPro);
    const speakSegmentsSpy = vi
      .spyOn(ttsService, 'speakSegments')
      .mockImplementation(() => new Promise(() => undefined));

    renderLesson('l1_c04');

    expect(await screen.findByRole('heading', { name: 'Listening Pro' })).toBeInTheDocument();
    expect(speakSegmentsSpy).toHaveBeenCalledWith(
      listeningPro.content.map(p => p.text),
      expect.objectContaining({
        owner: 'reader',
        startIndex: 0,
      })
    );
    expect(screen.getByTestId('scene-illustration-l1_c04_l1_c04_p1')).toBeInTheDocument();
    expect(screen.getByTestId('english-guide-l1_c04_p1')).toBeInTheDocument();
  });
});
