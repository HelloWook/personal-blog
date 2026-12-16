import remarkEne from './remarkEne';

const code = (lang: string, value: string) => ({ type: 'code', lang, value });

describe('remarkEne', () => {
  it('```ene 코드 블록을 source 속성을 가진 EneDiagram 요소로 바꾼다', () => {
    const tree = { type: 'root', children: [code('ene', 'a -> b : hi')] };

    remarkEne()(tree);

    expect(tree.children[0]).toEqual({
      type: 'mdxJsxFlowElement',
      name: 'EneDiagram',
      attributes: [{ type: 'mdxJsxAttribute', name: 'source', value: 'a -> b : hi' }],
      children: [],
    });
  });

  it('중첩된 ene 블록도 바꾸고 다른 언어의 코드 블록은 그대로 둔다', () => {
    const tsBlock = code('ts', 'const a = 1;');
    const quote = { type: 'blockquote', children: [code('ene', 'x -> y')] };
    const tree = { type: 'root', children: [tsBlock, quote] };

    remarkEne()(tree);

    expect(tree.children[0]).toBe(tsBlock);
    expect(quote.children[0]).toMatchObject({ name: 'EneDiagram' });
  });
});
