
const kickStreamers = [
  "Al_Hashidi",
  "alphaa27",
  "alrnd",
  "bobshayb",
  "drb7h",
  "f1aisal",
  "fhlwy",
  "Graficsaw",
  "hook",
  "ic4c",
  "id7o",
  "iimad",
  "IMonkey_D",
  "lhajar",
  "mohsen_18",
  "moustache",
  "musab",
  "nasser",
  "nefoxd",
  "ogxhusni",
  "okb8",
  "omar_enjoy",
  "peerless",
  "rayan_a3",
  "rayn",
  "S5B",
  "Seagull",
  "sensei-09",
  "TAF86",
  "vilwo",
  "w1pey",
  "Waakd",
  "wef0",
  "wolf",
  "ZOO6K",
];

const TOKEN_KEY = "kick_app_token";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function getKickAccessToken(env) {
  if (!env.KICK_CLIENT_ID || !env.KICK_CLIENT_SECRET) {
    throw new Error("Kick API credentials are not configured.");
  }

  // Check whether a valid token is already cached.
  if (!env.KICK_CACHE) {
    throw new Error("KV binding KICK_CACHE is missing.");
  }

  let cachedToken;
  try {
    cachedToken = await env.KICK_CACHE.get(TOKEN_KEY, "json");
  } catch {
    throw new Error("Unable to read the Kick token cache (KV).");
  }

  if (
    cachedToken?.access_token &&
    cachedToken?.expires_at &&
    cachedToken.expires_at > Date.now() + 120_000
  ) {
    return cachedToken.access_token;
  }

  // Request a new App Access Token from Kick.
  const body = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: env.KICK_CLIENT_ID,
    client_secret: env.KICK_CLIENT_SECRET,
  });

  const response = await fetch("https://id.kick.com/oauth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body,
  });

  if (!response.ok) {
    console.error("Kick token request failed:", response.status);
    throw new Error(`Kick OAuth token endpoint returned HTTP ${response.status}.`);
  }

  let tokenData;
  try {
    tokenData = await response.json();
  } catch {
    throw new Error("Kick OAuth returned an unreadable response.");
  }

  if (!tokenData.access_token || !tokenData.expires_in) {
    throw new Error("Kick returned an invalid access token.");
  }

  const expiresAt = Date.now() + tokenData.expires_in * 1000;

  // Store the token in Cloudflare KV.
  try {
    await env.KICK_CACHE.put(
      TOKEN_KEY,
      JSON.stringify({
        access_token: tokenData.access_token,
        expires_at: expiresAt,
      }),
      {
        expirationTtl: Math.max(
          60,
          Math.floor(tokenData.expires_in) - 120
        ),
      }
    );
  } catch {
    throw new Error("Unable to save the Kick token in Cloudflare KV.");
  }

  return tokenData.access_token;
}

async function getLiveStreams(env) {
  const accessToken = await getKickAccessToken(env);

  const url = new URL("https://api.kick.com/public/v1/channels");

  // Add each streamer as a separate slug parameter.
  for (const slug of kickStreamers) {
    url.searchParams.append("slug", slug);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    console.error("Kick channels request failed:", response.status);
    throw new Error(`Kick channels endpoint returned HTTP ${response.status}.`);
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Kick returned an unexpected channels response.");
  }

  const streams = result.data
    .filter((channel) => channel.stream?.is_live === true)
    .map((channel) => ({
      slug: channel.slug,
      isLive: true,
      title: channel.stream_title ?? "",
      viewers: channel.stream?.viewer_count ?? 0,
      thumbnail: channel.stream?.thumbnail ?? null,
      startedAt: channel.stream?.start_time ?? null,
      category: channel.category?.name ?? null,
    }));

  return {
    success: true,
    count: streams.length,
    streams,
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return jsonResponse({
        success: true,
        service: "RESPECT Community API",
        status: "online",
      });
    }

    if (url.pathname === "/api/live") {
      if (request.method !== "GET") {
        return jsonResponse(
          {
            success: false,
            error: "Method not allowed.",
          },
          405
        );
      }

      try {
        const result = await getLiveStreams(env);
        return jsonResponse(result);
      } catch (error) {
        console.error("Live API error:", error.message);

        return jsonResponse(
          {
            success: false,
            error: error instanceof Error ? error.message : "Unknown Kick API error.",
          },
          502
        );
      }
    }

    // Let Cloudflare serve the frontend assets and SPA routes.
    return env.ASSETS.fetch(request);
  },
};
