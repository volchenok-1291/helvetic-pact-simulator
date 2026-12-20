import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Download, Share2 } from 'lucide-react';
import { encodeScenarioToHash } from '../../engine/scenarioCodec';
import type { PresetId, ScenarioConfig } from '../../engine/types';
import { CitizenBadge } from '../common/CitizenBadge';

interface TopBarProps {
  config: ScenarioConfig;
  onSelectPreset: (presetId: Exclude<PresetId, 'custom'>) => void;
  onJumpToBiExport: () => void;
  onJumpToSources: () => void;
}

const PRESET_LIST: Array<{ id: Exclude<PresetId, 'custom'>; citizenProposed?: boolean }> = [
  { id: 'baseline' },
  { id: 'high_disruption' },
  { id: 'five_pillar', citizenProposed: true },
  { id: 'pact_2_0', citizenProposed: true },
];

export function TopBar({
  config,
  onSelectPreset,
  onJumpToBiExport,
  onJumpToSources,
}: TopBarProps) {
  const { t } = useTranslation();
  const [shareToast, setShareToast] = useState<string | null>(null);

  const handleShare = async () => {
    const { encoded, exceedsLimit } = encodeScenarioToHash(config);
    if (exceedsLimit) {
      setShareToast(t('app.urlTooLongWarning'));
      setTimeout(() => setShareToast(null), 5000);
      return;
    }
    const shareUrl = `${window.location.origin}/simulator#s=${encoded}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareToast(t('app.copied'));
      setTimeout(() => setShareToast(null), 2500);
    } catch {
      window.location.hash = `s=${encoded}`;
      setShareToast(t('app.copied'));
      setTimeout(() => setShareToast(null), 2500);
    }
  };

  const isCitizenPreset =
    config.presetId === 'five_pillar' || config.presetId === 'pact_2_0';

  return (
    <section
      aria-label={t('nav.simulatorToolbarAria')}
      className="border-b border-slate-200 bg-white"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-2 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#575B5F] mr-1 shrink-0">
              {t('app.presetsLabel')}:
            </span>
            {PRESET_LIST.map((preset) => {
              const active = config.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#D52B1E] bg-[#D52B1E] text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-[#111111] hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span>{t(`presets.${preset.id}`)}</span>
                  {preset.citizenProposed && (
                    <span
                      className={`text-[10px] px-1 rounded-full ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      *
                    </span>
                  )}
                </button>
              );
            })}
            {config.presetId === 'custom' && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-white whitespace-nowrap shrink-0">
                {t('presets.custom')}
              </span>
            )}
            {isCitizenPreset && <CitizenBadge compact />}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-[#111111] hover:bg-slate-50 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#D52B1E]" />
              <span>{t('app.shareLink')}</span>
            </button>

            <button
              type="button"
              onClick={onJumpToBiExport}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-[#111111] hover:bg-slate-50 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#575B5F]" />
              <span className="hidden sm:inline">{t('app.importExport')}</span>
            </button>

            <button
              type="button"
              onClick={onJumpToSources}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-[#111111] hover:bg-slate-50 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#575B5F]" />
              <span className="hidden sm:inline">{t('app.inspectSources')}</span>
            </button>
          </div>
        </div>

        {shareToast && (
          <div
            role="status"
            className="text-xs font-medium px-3 py-1.5 rounded bg-slate-900 text-white self-end"
          >
            {shareToast}
          </div>
        )}
      </div>
    </section>
  );
}
