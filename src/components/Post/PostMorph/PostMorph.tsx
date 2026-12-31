import React, { ReactNode, ViewTransition } from 'react';

interface PostMorphProps {
  part: 'cover' | 'title';
  fileName: string;
  children: ReactNode;
}

/** 목록과 글 상세에서 같은 part, fileName 으로 감싸면 페이지를 옮길 때 누른 자리에서 커지며 이어진다. */
const PostMorph = ({ part, fileName, children }: PostMorphProps) => (
  <ViewTransition name={`post-${part}-${fileName}`} share={`post-${part}`} default='none'>
    {children}
  </ViewTransition>
);

export default PostMorph;
