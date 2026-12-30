export interface ResumeItem {
  titleKey: string;
  descriptionKey?: string;
  period?: string;
  pullRequest?: { repo: string; number: number };
}

export interface ResumeSection {
  titleKey: string;
  items: ResumeItem[];
}

export const resume: ResumeSection[] = [
  {
    titleKey: 'resume.career.title',
    items: [
      { titleKey: 'resume.career.delivered', descriptionKey: 'resume.career.role', period: '2026.01 ~' },
      { titleKey: 'resume.career.welcome', descriptionKey: 'resume.career.role', period: '2025.09 ~ 2025.12' },
    ],
  },
  {
    titleKey: 'resume.openSource.title',
    items: [
      {
        titleKey: 'resume.openSource.orca.title',
        descriptionKey: 'resume.openSource.orca.description',
        pullRequest: { repo: 'stablyai/orca', number: 68014 },
      },
      {
        titleKey: 'resume.openSource.svelte.title',
        descriptionKey: 'resume.openSource.svelte.description',
        pullRequest: { repo: 'sveltejs/svelte', number: 18634 },
      },
      {
        titleKey: 'resume.openSource.react.title',
        descriptionKey: 'resume.openSource.react.description',
        pullRequest: { repo: 'reactjs/ko.react.dev', number: 1205 },
      },
      {
        titleKey: 'resume.openSource.antDesign.title',
        descriptionKey: 'resume.openSource.antDesign.description',
        pullRequest: { repo: 'ant-design-korea/ant-design', number: 21 },
      },
    ],
  },
  {
    titleKey: 'resume.education.title',
    items: [
      {
        titleKey: 'resume.education.university.title',
        descriptionKey: 'resume.education.university.description',
        period: '2019.03 ~ 2025.02',
      },
      { titleKey: 'resume.education.devcourse.title', period: '2024.07 ~ 2024.12' },
      { titleKey: 'resume.education.gdsc.title', period: '2023.03 ~ 2024.06' },
    ],
  },
  {
    titleKey: 'resume.certification.title',
    items: [{ titleKey: 'resume.certification.list' }],
  },
];
