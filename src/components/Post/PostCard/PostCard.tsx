import React from 'react';
import Image from 'next/image';
import { useFormatter } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { PostWithBlur } from '@/types/post';
import PostMorph from '../PostMorph/PostMorph';

type PostCardProps = Pick<PostWithBlur, 'title' | 'excerpt' | 'date' | 'thumbnail' | 'fileName' | 'blurDataURL'>;

const PostCard = ({ title, excerpt, date, thumbnail, fileName, blurDataURL }: PostCardProps) => {
  const format = useFormatter();

  return (
    <Link href={`/posts/${fileName}`} className='grid grid-cols-[96px_1fr] items-start gap-4 sm:grid-cols-[176px_1fr] sm:gap-6'>
      <PostMorph part='cover' fileName={fileName}>
        <div className='relative mt-1 overflow-hidden rounded-sm aspect-8/5 sm:mt-0'>
          {/* 바로 옆에 제목이 있어 스크린 리더에는 숨긴다 */}
          <Image
            src={thumbnail}
            alt=''
            fill
            sizes='(min-width: 640px) 176px, 96px'
            className='object-cover'
            placeholder='blur'
            blurDataURL={blurDataURL}
          />
        </div>
      </PostMorph>
      <div className='break-keep'>
        <PostMorph part='title' fileName={fileName}>
          <h3 className='w-fit'>
            <span className='link-underline'>{title}</span>
          </h3>
        </PostMorph>
        <p className='mt-1 text-base leading-[25px] text-base-content/75!'>{excerpt}</p>
        <time dateTime={date} className='block mt-1 text-[15px] tabular-nums text-base-content/75'>
          {format.dateTime(new Date(date), { dateStyle: 'long', timeZone: 'UTC' })}
        </time>
      </div>
    </Link>
  );
};

export default PostCard;
