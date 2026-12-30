import { fireEvent, render, screen } from '@testing-library/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import NavigationProgress from './NavigationProgress';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));

const mockPathname = usePathname as jest.Mock;

const App = () => (
  <>
    <NavigationProgress />
    <Link href='/ko/posts/a'>글 열기</Link>
  </>
);

describe('NavigationProgress', () => {
  it('링크를 누르지 않고 경로가 바뀌면(뒤로 가기) 진행 바를 보여주지 않는다', () => {
    mockPathname.mockReturnValue('/ko/posts/a');
    const { rerender } = render(<App />);

    mockPathname.mockReturnValue('/ko/posts');
    rerender(<App />);

    expect(screen.queryByTestId('navigation-progress')).not.toBeInTheDocument();
  });

  it('링크를 눌러 이동하면 진행 바를 보여주고, 도착하면 끝까지 채운다', () => {
    mockPathname.mockReturnValue('/ko/posts');
    const { rerender } = render(<App />);

    fireEvent.click(screen.getByText('글 열기'));
    expect(screen.getByTestId('navigation-progress')).toHaveStyle({ width: '20%' });

    mockPathname.mockReturnValue('/ko/posts/a');
    rerender(<App />);
    expect(screen.getByTestId('navigation-progress')).toHaveStyle({ width: '100%' });
  });
});
