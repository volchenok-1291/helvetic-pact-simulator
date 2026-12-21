import { onRequestPost, type FeedbackEnv } from '../functions/api/feedback';

interface WorkerEnv extends FeedbackEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
    if (request.method === 'POST' && normalizedPath === '/api/feedback') {
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
