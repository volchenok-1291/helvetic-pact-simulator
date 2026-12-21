import { onRequestPost, type FeedbackEnv } from '../functions/api/feedback';

interface WorkerEnv extends FeedbackEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'POST' && url.pathname === '/api/feedback') {
      return onRequestPost({ request, env });
    }
    return env.ASSETS.fetch(request);
  },
};
