import React, { ViewTransition } from 'react';

import { MDXRemote } from 'next-mdx-remote/rsc';
import { getFormatter } from 'next-intl/server';

import rehypePrettyCode, { type Options } from 'rehype-pretty-code';
import rehypeUnwrapImages from 'rehype-unwrap-images';

import Pre from '@/components/Pre/Pre';
import Image from 'next/image';
import { getBlurLocalImg } from '@/utils/blurImg';
import Comments from '@/components/Comments/Comments';
import EneDiagram from '@/components/EneDiagram/EneDiagram';
import remarkEne from '@/utils/remarkEne';
import { Post } from '@/types/post';
import PostMorph from '../PostMorph/PostMorph';

interface PostDetailProps extends Pick<Post, 'fileName' | 'title' | 'date' | 'series' | 'thumbnail'> {
  mdxContent: string;
}

const prettyCodeOptions: Options = {
  theme: {
    light: 'nord',
    dark: 'night-owl',
  },
  transformers: [],
};

const IMAGE_SIZES = '(min-width: 756px) 680px, 90vw';

const PostDetail = async ({ mdxContent, fileName, title, date, series, thumbnail }: PostDetailProps) => {
  const format = await getFormatter();

  return (
    <ViewTransition enter='post-enter' default='none'>
      <div className='max-w-[680px] mx-auto pt-2 sm:pt-6'>
        <article>
          <header className='mb-12'>
            <PostMorph part='title' fileName={fileName}>
              <h1 className='w-fit text-balance break-keep text-[30px]! leading-[40px]! sm:text-[38px]! sm:leading-[50px]!'>{title}</h1>
            </PostMorph>
            <div className='flex gap-3.5 mt-3.5 mb-8 text-base text-base-content/75'>
              <time dateTime={date} className='tabular-nums'>
                {format.dateTime(new Date(date), { dateStyle: 'long', timeZone: 'UTC' })}
              </time>
              <span>{series}</span>
            </div>
            <PostMorph part='cover' fileName={fileName}>
              <div className='relative overflow-hidden rounded-sm aspect-3/2'>
                {/* 분위기를 위한 사진이라 스크린 리더에는 숨긴다 */}
                <Image
                  src={thumbnail}
                  alt=''
                  fill
                  preload
                  sizes={IMAGE_SIZES}
                  className='object-cover'
                  placeholder='blur'
                  blurDataURL={await getBlurLocalImg(thumbnail)}
                />
              </div>
            </PostMorph>
          </header>
          <MDXRemote
            source={mdxContent}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkEne],
                rehypePlugins: [rehypeUnwrapImages, [rehypePrettyCode, prettyCodeOptions]],
              },
            }}
            components={{
              EneDiagram,
              // 제목은 위 header 가 frontmatter 로 보여주므로 본문의 '# 제목' 은 그리지 않는다
              h1: () => null,
              p: (props) => <p {...props} className='my-5 leading-8 break-keep' />,
              h2: (props) => {
                const text = String(props.children);
                const id = text.toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s-]/g, '').replace(/\s+/g, '-');
                return <h2 {...props} id={id} className='mt-16 mb-4 text-[26px] leading-9 font-bold break-keep' />;
              },
              h3: (props) => {
                const text = String(props.children);
                const id = text.toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s-]/g, '').replace(/\s+/g, '-');
                return <h3 {...props} id={id} className='mt-10 mb-2 text-xl font-semibold break-keep' />;
              },
              ul: (props) => <ul {...props} className='my-5 pl-6 list-disc leading-8 break-keep' />,
              ol: (props) => <ol {...props} className='my-5 pl-6 list-decimal leading-8 break-keep' />,
              a: (props) => <a {...props} className='underline decoration-1 underline-offset-[5px] hover:decoration-2' />,
              pre: Pre,
              img: async (props) => {
                const blurDataURL = await getBlurLocalImg(props.src);
                return (
                  <Image
                    {...props}
                    alt={props.alt ?? ''}
                    width={1200}
                    height={675}
                    sizes={IMAGE_SIZES}
                    className='w-full my-8 rounded-xl'
                    blurDataURL={blurDataURL}
                    placeholder='blur'
                  />
                );
              },
            }}
          />
        </article>
        <Comments />
      </div>
    </ViewTransition>
  );
};

export default PostDetail;
