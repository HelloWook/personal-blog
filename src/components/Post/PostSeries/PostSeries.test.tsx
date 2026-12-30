import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import PostSeries from './PostSeries';
import messages from '../../../../messages/ko.json';

const post = (title: string, series: string, date: string) => ({
  title,
  series,
  date,
  excerpt: `${title} 요약`,
  thumbnail: '/thumbnail/test/index.png',
  slug: title,
  fileName: title,
  blurDataURL: 'data:image/png;base64,AAAA',
});

const renderSeries = () =>
  render(
    <NextIntlClientProvider locale='ko' messages={messages}>
      <PostSeries
        postList={[post('router', 'Translation', '2026-09-15'), post('modal', 'Article', '2026-03-12'), post('scroll', 'Article', '2025-10-22')]}
        seriesList={['Article', 'Blog', 'Translation']}
      />
    </NextIntlClientProvider>
  );

const titles = () => screen.getAllByRole('heading').map((heading) => heading.textContent);

describe('PostSeries', () => {
  it('처음에는 모든 글을 요약, 날짜와 함께 보여준다', () => {
    renderSeries();

    expect(titles()).toEqual(['router', 'modal', 'scroll']);
    const link = screen.getByRole('link', { name: /router/ });
    expect(link).toHaveAttribute('href', '/ko/posts/router');
    expect(link).toHaveTextContent('router 요약2026년 9월 15일');
  });

  it('분류를 글이 많은 순서로 개수와 함께 보여준다', () => {
    renderSeries();

    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['전체3', 'Article2', 'Translation1', 'Blog0']);
  });

  it('분류를 누르면 그 분류의 글만 보여주고, 전체를 누르면 되돌아온다', async () => {
    const user = userEvent.setup();
    renderSeries();

    await user.click(screen.getByRole('button', { name: /Article/ }));
    expect(titles()).toEqual(['modal', 'scroll']);
    expect(screen.getByRole('button', { name: /Article/ })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: /전체/ }));
    expect(titles()).toEqual(['router', 'modal', 'scroll']);
  });
});
