import { render, screen, within } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import PostTitleList from './PostTitleList';

const posts = [
  { title: '셋째 글', date: '2026-03-01', fileName: 'third' },
  { title: '둘째 글', date: '2026-01-31', fileName: 'second' },
  { title: '첫째 글', date: '2025-12-31', fileName: 'first' },
];

const renderList = (locale: string) =>
  render(
    <NextIntlClientProvider locale={locale} messages={{}}>
      <PostTitleList posts={posts} />
    </NextIntlClientProvider>
  );

describe('PostTitleList', () => {
  it('글을 연도별로 묶어 최신 연도부터 보여준다', () => {
    renderList('ko');

    expect(screen.getAllByRole('heading').map((heading) => heading.textContent)).toEqual(['2026', '2025']);
    const [latest, previous] = screen.getAllByRole('list');
    expect(within(latest).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['셋째 글3월 1일', '둘째 글1월 31일']);
    expect(within(previous).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['첫째 글12월 31일']);
  });

  it('제목을 누르면 해당 글로 이동한다', () => {
    renderList('ko');

    expect(screen.getByRole('link', { name: /첫째 글/ })).toHaveAttribute('href', '/ko/posts/first');
  });

  it('영어에서는 날짜를 영어로 보여준다', () => {
    renderList('en');

    expect(screen.getByText('Dec 31')).toBeInTheDocument();
  });
});
