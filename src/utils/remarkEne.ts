// ```ene 코드 블록을 <EneDiagram source="..." /> 로 바꾸는 remark 플러그인.
// next-mdx-remote 는 MDX 안의 JS 표현식을 막기 때문에(blockJS) 문자열 속성으로만 넘긴다.
interface MdastNode {
  type: string;
  lang?: string | null;
  value?: string;
  children?: MdastNode[];
  [key: string]: unknown;
}

const toEneDiagram = (source: string): MdastNode => ({
  type: 'mdxJsxFlowElement',
  name: 'EneDiagram',
  attributes: [{ type: 'mdxJsxAttribute', name: 'source', value: source }],
  children: [],
});

const replaceEneBlocks = (node: MdastNode) => {
  node.children = node.children?.map((child) => {
    if (child.type === 'code' && child.lang === 'ene') return toEneDiagram(child.value ?? '');
    replaceEneBlocks(child);
    return child;
  });
};

const remarkEne = () => replaceEneBlocks;

export default remarkEne;
