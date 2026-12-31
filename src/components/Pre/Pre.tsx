'use client';

import { Check, Clipboard } from 'lucide-react';
import { DetailedHTMLProps, HTMLAttributes, useRef, useState } from 'react';

export default function Pre({ children, ...props }: DetailedHTMLProps<HTMLAttributes<HTMLPreElement>, HTMLPreElement>) {
  const [isCopied, setIsCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const handleClickCopy = async () => {
    const code = preRef.current?.textContent;

    if (code) {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 3000);
    }
  };

  return (
    <pre ref={preRef} {...props} className='relative '>
      {/* 코드 배경은 두 테마 모두 어두워서 아이콘 색을 밝게 고정한다 */}
      <button
        aria-label='copy code'
        disabled={isCopied}
        onClick={handleClickCopy}
        className='absolute z-10 p-1.5 rounded-md cursor-pointer bg-inherit top-2 right-2 text-[#d8dee9]/65 hover:text-[#d8dee9]'
      >
        {isCopied ? <Check size={20} /> : <Clipboard size={20} />}
      </button>
      {children}
    </pre>
  );
}
