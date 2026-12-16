import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ThemeToggle from './ThemeToggle';

const clearThemeCookie = () => {
  document.cookie = 'theme=;path=/;max-age=0';
};

describe('ThemeToggle', () => {
  beforeEach(() => {
    clearThemeCookie();
    document.documentElement.removeAttribute('data-theme');
  });

  it('컴포넌트가 정상적으로 렌더링된다', () => {
    render(<ThemeToggle />);
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('테마를 변경하면 data-theme 속성과 쿠키가 업데이트된다', async () => {
    render(<ThemeToggle />);
    const checkbox = screen.getByRole('checkbox');

    fireEvent.click(checkbox);
    expect(document.documentElement).toHaveAttribute('data-theme', 'synthwave');
    expect(document.cookie).toContain('theme=synthwave');
    await waitFor(() => expect(checkbox).not.toBeChecked());

    fireEvent.click(checkbox);
    expect(document.documentElement).toHaveAttribute('data-theme', 'pastel');
    expect(document.cookie).toContain('theme=pastel');
    await waitFor(() => expect(checkbox).toBeChecked());
  });

  it('<html> 속성이 지워져도 마운트 시 저장된 테마를 복원한다', () => {
    document.cookie = 'theme=synthwave;path=/';

    render(<ThemeToggle />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'synthwave');
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });
});
