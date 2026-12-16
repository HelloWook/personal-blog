'use client';

import { useLocale } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import type { EneDiagram as EnePlayer } from '@ene-diagram/react';

interface EneDiagramProps {
  source: string;
}

// 플레이어(와 flow 레이아웃용 elkjs)는 무거워서 다이어그램이 화면 근처에 올 때 불러온다.
// 그 전까지는 정적 HTML에 담긴 소스 텍스트를 보여준다. 플레이어도 준비될 때까지 같은 텍스트를 보여준다.
const EneDiagram = ({ source }: EneDiagramProps) => {
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [Player, setPlayer] = useState<typeof EnePlayer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import('@ene-diagram/react').then((module) => setPlayer(() => module.EneDiagram));
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className='my-6 overflow-x-auto rounded-xl bg-white p-4'>
      {Player ? (
        <Player source={source} lang={locale === 'ko' ? 'ko' : 'en'} />
      ) : (
        <pre className='ene-source text-sm text-gray-700'>{source}</pre>
      )}
    </div>
  );
};

export default EneDiagram;
