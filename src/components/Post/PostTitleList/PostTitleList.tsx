import React from 'react';
import { useFormatter } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Post } from '@/types/post';
import PostMorph from '../PostMorph/PostMorph';

interface PostTitleListProps {
  /** 최신순으로 정렬된 글 목록 */
  posts: Pick<Post, 'title' | 'date' | 'fileName'>[];
}

const PostTitleList = ({ posts }: PostTitleListProps) => {
  const format = useFormatter();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <div className='flex flex-col gap-7'>
      {years.map((year) => (
        <section key={year} className='grid gap-1 sm:grid-cols-[104px_1fr] sm:gap-0'>
          <h3 className='sm:pt-1.5'>
            <time dateTime={year} className='text-lg font-normal tabular-nums text-base-content/75'>
              {year}
            </time>
          </h3>
          <ul>
            {posts
              .filter((post) => post.date.startsWith(year))
              .map((post) => (
                <li key={post.fileName}>
                  <Link href={`/posts/${post.fileName}`} className='flex items-baseline justify-between gap-5 py-1.5'>
                    <PostMorph part='title' fileName={post.fileName}>
                      <span className='break-keep'>
                        <span className='link-underline'>{post.title}</span>
                      </span>
                    </PostMorph>
                    <time dateTime={post.date} className='text-[15px] whitespace-nowrap tabular-nums text-base-content/75'>
                      {format.dateTime(new Date(post.date), { month: 'short', day: 'numeric', timeZone: 'UTC' })}
                    </time>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
};

export default PostTitleList;
