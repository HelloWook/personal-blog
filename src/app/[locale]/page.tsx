import { ViewTransition } from 'react';
import Introduce from '@/components/Introduce/Introduce';
import PostTitleList from '@/components/Post/PostTitleList/PostTitleList';
import { getAllPosts } from '@/utils/file';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { buildAlternates } from '@/utils/seo';

const RECENT_POST_COUNT = 10;

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    title: { absolute: t('title') },
    description: t('description'),
    alternates: buildAlternates(locale),
    openGraph: {
      url: `/${locale}`,
      title: t('title'),
      description: t('description'),
    },
  };
}

export default async function Home({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('HomePage');

  return (
    <ViewTransition exit='list-exit' default='none'>
      <div>
        <Introduce />
        <h2 className='mb-5 text-2xl font-bold'>{t('recentPosts')}</h2>
        <PostTitleList posts={getAllPosts(undefined, locale).slice(0, RECENT_POST_COUNT)} />
      </div>
    </ViewTransition>
  );
}
