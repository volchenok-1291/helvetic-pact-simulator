import { onRequestPost } from '../functions/api/feedback';

interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  FEEDBACK_WEBHOOK_URL?: string;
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
