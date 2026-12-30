import Introduce from '@/components/Introduce/Introduce';
import Resume from '@/components/Resume/Resume';
import React from 'react';
import { resume } from '@/datas/resume';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { buildAlternates } from '@/utils/seo';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AboutsPage' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: buildAlternates(locale, 'abouts'),
    openGraph: {
      url: `/${locale}/abouts`,
      title: t('title'),
      description: t('description'),
    },
  };
}

const About = async ({ params }: LocalePageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className='w-full'>
      <Introduce />
      <Resume sections={resume} />
    </div>
  );
};

export default About;
