import { isEnvBrowser } from './misc';

async function fetchNui<T = any, D = any>(eventName: string, data?: D, mockResp?: T): Promise<T> {
  const options = {
    method: 'post',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(data),
  };

  if (isEnvBrowser() && mockResp) {
    return mockResp;
  }

  const resourceName = 'npwd_stats';
  const resp = await fetch(`https://${resourceName}/${eventName}`, options);
  return resp.json();
}

export default fetchNui;
