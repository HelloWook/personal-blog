import { ViewTransition } from 'react';
import PostSeries from '@/components/Post/PostSeries/PostSeries';
import { getPostsWithBlurData, getAllSeries } from '@/utils/file';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { buildAlternates } from '@/utils/seo';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PostPage' });
  const meta = await getTranslations({ locale, namespace: 'Meta' });

  return {
    title: t('allPosts'),
    description: meta('postsDescription'),
    alternates: buildAlternates(locale, 'posts'),
    openGraph: {
      url: `/${locale}/posts`,
      title: t('allPosts'),
      description: meta('postsDescription'),
    },
  };
}

const PostPage = async ({ params }: LocalePageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const postList = await getPostsWithBlurData(undefined, locale);
  const seriesList = getAllSeries(undefined, locale);
  const t = await getTranslations('PostPage');

  return (
    <ViewTransition exit='list-exit' default='none'>
      <div className='w-full pt-3'>
        <h2 className='mb-2 text-2xl font-bold'>{t('allPosts')}</h2>
        <PostSeries postList={postList} seriesList={seriesList} />
      </div>
    </ViewTransition>
  );
};

export default PostPage;
