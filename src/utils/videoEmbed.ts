export type ParsedVideoSource =
  | { kind: 'native'; src: string }
  | { kind: 'iframe'; src: string; provider: 'youtube' | 'vimeo' };

const DIRECT_VIDEO_EXT = /\.(mp4|webm|ogg)(\?.*)?$/i;
const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{6,20}$/;
const VIMEO_ID_PATTERN = /^\d{4,15}$/;

export function parseVideoSource(rawUrl?: string): ParsedVideoSource | null {
  if (!rawUrl) return null;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();

  if (DIRECT_VIDEO_EXT.test(parsed.pathname)) {
    return { kind: 'native', src: parsed.toString() };
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.replace(/^\/+/, '').split('/')[0] ?? '';
    if (YOUTUBE_ID_PATTERN.test(id)) {
      return {
        kind: 'iframe',
        src: `https://www.youtube-nocookie.com/embed/${id}`,
        provider: 'youtube',
      };
    }
    return null;
  }

  if (
    host === 'youtube.com' ||
    host === 'www.youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'www.youtube-nocookie.com' ||
    host === 'youtube-nocookie.com'
  ) {
    let id = '';
    if (parsed.pathname === '/watch') {
      id = parsed.searchParams.get('v') ?? '';
    } else if (parsed.pathname.startsWith('/embed/')) {
      id = parsed.pathname.slice('/embed/'.length).split('/')[0] ?? '';
    } else if (parsed.pathname.startsWith('/shorts/')) {
      id = parsed.pathname.slice('/shorts/'.length).split('/')[0] ?? '';
    }
    if (YOUTUBE_ID_PATTERN.test(id)) {
      return {
        kind: 'iframe',
        src: `https://www.youtube-nocookie.com/embed/${id}`,
        provider: 'youtube',
      };
    }
    return null;
  }

  if (host === 'vimeo.com' || host === 'www.vimeo.com') {
    const id = parsed.pathname.replace(/^\/+/, '').split('/')[0] ?? '';
    if (VIMEO_ID_PATTERN.test(id)) {
      return {
        kind: 'iframe',
        src: `https://player.vimeo.com/video/${id}?dnt=1`,
        provider: 'vimeo',
      };
    }
    return null;
  }

  if (host === 'player.vimeo.com' && parsed.pathname.startsWith('/video/')) {
    const id = parsed.pathname.slice('/video/'.length).split('/')[0] ?? '';
    if (VIMEO_ID_PATTERN.test(id)) {
      return {
        kind: 'iframe',
        src: `https://player.vimeo.com/video/${id}?dnt=1`,
        provider: 'vimeo',
      };
    }
    return null;
  }

  return null;
}
