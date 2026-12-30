'use client';

import { useState } from 'react';
import PostSeriesList, { ALL_SERIES } from '@/components/Post/PostSeriesList/PostSeriesList';
import { PostWithBlur } from '@/types/post';
import PostCard from '../PostCard/PostCard';

interface PostSeriesProps {
  postList: PostWithBlur[];
  seriesList: string[];
}

const PostSeries = ({ postList, seriesList }: PostSeriesProps) => {
  const [selectedSeries, setSelectedSeries] = useState(ALL_SERIES);

  const postsIn = (series: string) => (series === ALL_SERIES ? postList : postList.filter((post) => post.series === series));

  // 전체를 맨 앞에 두고, 나머지는 글이 많은 분류부터 보여준다
  const seriesWithCount = [ALL_SERIES, ...seriesList]
    .map((name) => ({ name, count: postsIn(name).length }))
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <PostSeriesList seriesList={seriesWithCount} selectedSeries={selectedSeries} onSelect={setSelectedSeries} />
      <ul className='grid gap-7'>
        {postsIn(selectedSeries).map((post) => (
          <li key={post.fileName}>
            <PostCard
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              thumbnail={post.thumbnail}
              fileName={post.fileName}
              blurDataURL={post.blurDataURL}
            />
          </li>
        ))}
      </ul>
    </>
  );
};

export default PostSeries;
