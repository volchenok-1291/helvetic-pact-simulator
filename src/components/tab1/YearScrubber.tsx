import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface YearScrubberProps {
  year: number;
  onChangeYear: (year: number) => void;
}

const YEARS = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];

export function YearScrubber({ year, onChangeYear }: YearScrubberProps) {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      onChangeYear(year >= 2035 ? 2025 : year + 1);
    }, 850);
    return () => window.clearInterval(timer);
  }, [playing, year, onChangeYear]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D52B1E] hover:bg-[#B82218] text-white text-xs font-semibold transition-colors shrink-0"
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{playing ? t('tab1.pause') : t('tab1.play')}</span>
      </button>

      <div className="flex items-center gap-2 flex-1 min-w-[200px]">
        <label
          htmlFor="year-scrubber"
          className="text-xs font-semibold text-[#575B5F] shrink-0"
        >
          {t('tab1.yearLabel')}:
        </label>
        <input
          id="year-scrubber"
          type="range"
          min={2025}
          max={2035}
          step={1}
          value={year}
          onChange={(e) => {
            setPlaying(false);
            onChangeYear(Number(e.target.value));
          }}
          className="w-full accent-[#D52B1E] cursor-pointer"
        />
        <span className="text-sm font-bold tabular-nums text-[#111111] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded shrink-0">
          {year}
        </span>
      </div>

      <div className="hidden xl:flex items-center gap-1">
        {YEARS.map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => {
              setPlaying(false);
              onChangeYear(y);
            }}
            className={`px-1.5 py-0.5 text-[11px] font-medium rounded tabular-nums transition-colors ${
              y === year
                ? 'bg-[#D52B1E] text-white'
                : 'text-[#575B5F] hover:bg-slate-100'
            }`}
          >
            {y}
          </button>
        ))}
      </div>
    </div>
  );
}
