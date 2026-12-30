import React from 'react';
import { getTranslations } from 'next-intl/server';
import type { ResumeSection } from '@/datas/resume';

interface ResumeProps {
  sections: ResumeSection[];
}

const Resume = async ({ sections }: ResumeProps) => {
  const t = await getTranslations();
  return (
    <div className='flex flex-col gap-8 pt-6 pb-16 text-base break-keep'>
      {sections.map((section) => (
        <section key={section.titleKey} className='grid gap-2 sm:grid-cols-[7rem_1fr]'>
          <h2 className='font-bold'>{t(section.titleKey)}</h2>
          <ul className='flex flex-col gap-2'>
            {section.items.map(({ titleKey, descriptionKey, period, pullRequest }) => (
              <li key={titleKey} className='flex flex-wrap gap-x-3'>
                <span>{t(titleKey)}</span>
                {descriptionKey && <span className='text-base-content/70'>{t(descriptionKey)}</span>}
                {period && <span className='tabular-nums text-base-content/70 sm:ml-auto'>{period}</span>}
                {pullRequest && (
                  <a
                    href={`https://github.com/${pullRequest.repo}/pull/${pullRequest.number}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline underline-offset-4 sm:ml-auto'
                  >
                    PR #{pullRequest.number}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default Resume;
