import { useTranslations } from 'next-intl';

export const ALL_SERIES = 'All';

interface PostSeriesListProps {
  seriesList: { name: string; count: number }[];
  selectedSeries: string;
  onSelect: (series: string) => void;
}

const PostSeriesList = ({ seriesList, selectedSeries, onSelect }: PostSeriesListProps) => {
  const t = useTranslations('PostPage');

  return (
    <div className='flex flex-wrap mb-6 gap-x-5 gap-y-1'>
      {seriesList.map(({ name, count }) => {
        const selected = name === selectedSeries;
        return (
          <button
            key={name}
            type='button'
            aria-pressed={selected}
            onClick={() => onSelect(name)}
            className={`py-1 cursor-pointer hover:text-base-content ${selected ? 'font-bold' : 'text-base-content/75'}`}
          >
            {name === ALL_SERIES ? t('all') : name}
            <span className='ml-1.5 text-[15px] font-normal tabular-nums'>{count}</span>
          </button>
        );
      })}
    </div>
  );
};

export default PostSeriesList;
