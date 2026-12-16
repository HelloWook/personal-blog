import React, { ViewTransition } from 'react';

import { MDXRemote } from 'next-mdx-remote/rsc';

import rehypePrettyCode, { type Options } from 'rehype-pretty-code';
import rehypeUnwrapImages from 'rehype-unwrap-images';

import Pre from '@/components/Pre/Pre';
import Image from 'next/image';
import { getBlurLocalImg } from '@/utils/blurImg';
import Comments from '@/components/Comments/Comments';
import EneDiagram from '@/components/EneDiagram/EneDiagram';
import remarkEne from '@/utils/remarkEne';

interface PostDetailProps {
  mdxContent: string;
}

const prettyCodeOptions: Options = {
  theme: {
    light: 'nord',
    dark: 'night-owl',
  },
  transformers: [],
};
// 화면 전환 애니메이션은 글 상세에 들어오고 나갈 때만 쓴다 (enter/exit 외의 변화는 'none').
const PostDetail = ({ mdxContent }: PostDetailProps) => {
  return (
    <ViewTransition enter='post-enter' exit='post-exit' default='none'>
      <article>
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
            p: (props) => <p {...props} className='my-4 leading-8' />,
            h2: (props) => {
              const text = String(props.children);
              const id = text.toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s-]/g, '').replace(/\s+/g, '-');
              return <h2 {...props} id={id} className='mt-10 mb-3 text-2xl font-bold' />;
            },
            h3: (props) => {
              const text = String(props.children);
              const id = text.toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s-]/g, '').replace(/\s+/g, '-');
              return <h3 {...props} id={id} className='mt-8 mb-2 text-xl font-semibold' />;
            },
            ul: (props) => <ul {...props} className='my-4 pl-6 list-disc leading-8' />,
            ol: (props) => <ol {...props} className='my-4 pl-6 list-decimal leading-8' />,
            a: (props) => <a {...props} className='text-blue-500 underline-animation' />,
            pre: Pre,
            img: async (props) => {
              const blurDataURL = await getBlurLocalImg(props.src);
              return (
                <h2 className='relative w-full my-6'>
                  <Image
                    {...props}
                    alt={props.alt ?? '커버 이미지'}
                    width={1200}
                    height={675}
                    className='contain rounded-xl'
                    blurDataURL={blurDataURL}
                    placeholder='blur'
                  />
                </h2>
              );
            },
          }}
        />
      </article>
      <Comments />
    </ViewTransition>
  );
};

export default PostDetail;
