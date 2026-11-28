function json(body, status = 200) {
  return Response.json(body, {status, headers: {"Cache-Control": "no-store"}});
}

async function getAgentSession(url, env) {
  const agentId = env.ELEVENLABS_AGENT_ID;
  if (!agentId) return json({configured: false});

  if (url.searchParams.has("probe") || !env.ELEVENLABS_API_KEY) {
    return json({configured: true, agentId});
  }

  const providerURL = new URL("https://api.elevenlabs.io/v1/convai/conversation/get-signed-url");
  providerURL.searchParams.set("agent_id", agentId);
  try {
    const response = await fetch(providerURL, {
      headers: {"xi-api-key": env.ELEVENLABS_API_KEY},
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const data = await response.json();
      if (typeof data.signed_url === "string" && data.signed_url.startsWith("wss://")) {
        return json({configured: true, agentId, signedUrl: data.signed_url});
      }
    }
  } catch {
    // Let the client try the configured agent ID if signing fails.
  }
  return json({configured: true, agentId, warning: "Could not start a signed voice session"});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/agent-session") {
      if (request.method !== "GET") {
        return new Response(null, {status: 405, headers: {Allow: "GET"}});
      }
      return getAgentSession(url, env);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, {status: 405, headers: {Allow: "GET, HEAD"}});
    }
    if (url.pathname === "/record") {
      return new Response(null, {status: 308, headers: {Location: "/record/" + url.search}});
    }
    if (url.pathname === "/demo" || url.pathname === "/demo/index.html" || url.pathname === "/index.html") {
      const destination = url.pathname === "/index.html" ? "/" : "/demo/";
      return new Response(null, {status: 308, headers: {Location: destination + url.search}});
    }

    const assetPath = url.pathname === "/record/" ? "/demo/" : url.pathname;
    if (!Object.hasOwn(assets, assetPath)) return new Response("Not found", {status: 404});
    const asset = assets[assetPath];
    const body = asset.binary ? Uint8Array.from(atob(asset.body), character => character.charCodeAt(0)) : asset.body;
    return new Response(request.method === "HEAD" ? null : body, {
      headers: {"Content-Type": asset.type, "X-Content-Type-Options": "nosniff"},
    });
  },
};
