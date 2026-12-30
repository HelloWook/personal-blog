import { render, screen, within } from '@testing-library/react';
import { createTranslator } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Resume from './Resume';
import { resume } from '@/datas/resume';
import ko from '../../../messages/ko.json';
import en from '../../../messages/en.json';

jest.mock('next-intl/server', () => ({ getTranslations: jest.fn() }));

const renderResume = async (locale: string, messages: typeof ko) => {
  const t = createTranslator({
    locale,
    messages,
    onError: (error) => {
      throw error;
    },
  });
  (getTranslations as jest.Mock).mockResolvedValue(t);
  render(await Resume({ sections: resume }));
};

describe('Resume', () => {
  it('경력을 회사, 직무, 기간 한 줄로 보여준다', async () => {
    await renderResume('ko', ko);

    const [current, previous] = within(screen.getAllByRole('list')[0]).getAllByRole('listitem');
    expect(current).toHaveTextContent('딜리버드 코리아프론트엔드 개발자2026.01 ~');
    expect(previous).toHaveTextContent('웰컴 모빌리티프론트엔드 개발자2025.09 ~ 2025.12');
  });

  it('오픈소스 항목은 해당 PR로 연결된다', async () => {
    await renderResume('ko', ko);

    expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/stablyai/orca/pull/68014',
      'https://github.com/sveltejs/svelte/pull/18634',
      'https://github.com/reactjs/ko.react.dev/pull/1205',
      'https://github.com/ant-design-korea/ant-design/pull/21',
    ]);
  });

  it('영어에서도 모든 항목이 번역되어 나온다', async () => {
    await renderResume('en', en);

    expect(screen.getAllByRole('heading').map((heading) => heading.textContent)).toEqual([
      'Career',
      'Open source',
      'Education',
      'Certificates',
    ]);
    expect(document.body).not.toHaveTextContent(/[가-힣]/);
  });
});
