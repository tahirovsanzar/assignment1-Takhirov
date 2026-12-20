function sendJson(res, status, payload, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers,
  });
  res.end(status === 204 ? undefined : JSON.stringify(payload));
}

function sendError(res, status, message, details, headers = {}) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error }, headers);
}

async function parseBody(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 1_000_000) {
      const error = new Error('Request body is too large');
      error.status = 400;
      throw error;
    }
  }
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    const error = new Error('Invalid JSON');
    error.status = 400;
    throw error;
  }
  if (body === null || Array.isArray(body) || typeof body !== 'object') {
    const error = new Error('Body must be a JSON object');
    error.status = 400;
    throw error;
  }
  return body;
}

module.exports = { sendJson, sendError, parseBody };
