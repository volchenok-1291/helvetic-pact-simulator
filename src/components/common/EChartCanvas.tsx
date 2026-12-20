import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import type { EChartsCoreOption, EChartsType } from 'echarts/core';
import { echarts } from '../../charts/echartsSetup';

export interface EChartCanvasHandle {
  exportImage: (type: 'png' | 'svg', filename: string) => void;
}

interface EChartCanvasProps {
  option: EChartsCoreOption;
  heightClassName?: string;
  onChartClick?: (params: Record<string, unknown>) => void;
}

export const EChartCanvas = forwardRef<EChartCanvasHandle, EChartCanvasProps>(
  function EChartCanvas({ option, heightClassName = 'h-[440px]', onChartClick }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const chartRef = useRef<EChartsType | null>(null);

    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      const chart = echarts.init(el, undefined, { renderer: 'canvas' });
      chartRef.current = chart;

      const observer = new ResizeObserver(() => {
        chart.resize();
      });
      observer.observe(el);

      return () => {
        observer.disconnect();
        chart.dispose();
        chartRef.current = null;
      };
    }, []);

    useEffect(() => {
      const chart = chartRef.current;
      if (!chart) return;
      chart.setOption(option, { notMerge: true });
    }, [option]);

    useEffect(() => {
      const chart = chartRef.current;
      if (!chart || !onChartClick) return;
      const handler = (params: unknown) => {
        if (params && typeof params === 'object') {
          onChartClick(params as Record<string, unknown>);
        }
      };
      chart.on('click', handler);
      return () => {
        chart.off('click', handler);
      };
    }, [onChartClick]);

    useImperativeHandle(ref, () => ({
      exportImage(type, filename) {
        const chart = chartRef.current;
        if (!chart) return;
        const dataUrl = chart.getDataURL({
          type: type === 'svg' ? 'svg' : 'png',
          pixelRatio: 2,
          backgroundColor: '#FFFFFF',
        });
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = filename;
        a.click();
      },
    }));

    return (
      <div
        ref={containerRef}
        className={`w-full min-w-0 ${heightClassName}`}
      />
    );
  },
);
