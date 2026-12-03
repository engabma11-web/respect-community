
import { createServer } from "node:http";
import { randomBytes, createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { config } from "./config.mjs";
import { getLiveStreams } from "./kick-api.mjs";

const PORT = config.port;

const TOKEN_FILE = fileURLToPath(
  new URL("./kick-tokens.json", import.meta.url)
);

const pendingAuthorizations = new Map();

function createPkcePair() {
  const verifier = randomBytes(64).toString("base64url");

  const challenge = createHash("sha256")
    .update(verifier)
    .digest("base64url");

  return { verifier, challenge };
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "http://localhost:5173",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });

  res.end(JSON.stringify(data, null, 2));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "http://localhost:5173",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });

    return res.end();
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    return sendJson(res, 200, {
      status: "ok",
      message: "RESPECT Backend is running",
    });
  }

  if (req.method === "GET" && url.pathname === "/api/live") {
    try {
      const liveStreams = await getLiveStreams();

      return sendJson(res, 200, {
        success: true,
        count: liveStreams.length,
        streams: liveStreams,
      });
    } catch {
      return sendJson(res, 502, {
        success: false,
        error: "Unable to retrieve live streams from Kick.",
      });
    }
  }

  if (req.method === "GET" && url.pathname === "/auth/kick") {
    if (!config.kick.clientId || !config.kick.clientSecret) {
      return sendJson(res, 500, {
        error: "Kick credentials are not configured.",
      });
    }

    const state = randomBytes(32).toString("hex");
    const { verifier, challenge } = createPkcePair();

    pendingAuthorizations.set(state, {
      verifier,
      createdAt: Date.now(),
    });

    const authorizeUrl = new URL(
      "https://id.kick.com/oauth/authorize"
    );

    authorizeUrl.search = new URLSearchParams({
      client_id: config.kick.clientId,
      response_type: "code",
      redirect_uri: config.kick.redirectUri,
      scope: config.kick.scopes.join(" "),
      state,
      code_challenge: challenge,
      code_challenge_method: "S256",
    }).toString();

    res.writeHead(302, {
      Location: authorizeUrl.toString(),
      "Cache-Control": "no-store",
    });

    return res.end();
  }

  if (req.method === "GET" && url.pathname === "/") {
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const oauthError = url.searchParams.get("error");

    if (oauthError) {
      return sendJson(res, 400, {
        error: "Kick authorization was not completed.",
      });
    }

    if (!code || !state) {
      return sendJson(res, 200, {
        status: "ok",
        message: "RESPECT Backend is running",
      });
    }

    const authorization = pendingAuthorizations.get(state);

    if (!authorization) {
      return sendJson(res, 400, {
        error: "Invalid or expired authorization state.",
      });
    }

    pendingAuthorizations.delete(state);

    if (Date.now() - authorization.createdAt > 10 * 60 * 1000) {
      return sendJson(res, 400, {
        error: "Authorization request expired. Please try again.",
      });
    }

    try {
      const tokenResponse = await fetch(
        "https://id.kick.com/oauth/token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            code,
            client_id: config.kick.clientId,
            client_secret: config.kick.clientSecret,
            redirect_uri: config.kick.redirectUri,
            grant_type: "authorization_code",
            code_verifier: authorization.verifier,
          }),
        }
      );

      if (!tokenResponse.ok) {
        return sendJson(res, 502, {
          error: "Kick token exchange failed.",
          status: tokenResponse.status,
        });
      }

      const tokens = await tokenResponse.json();

      if (!tokens.access_token || !tokens.refresh_token) {
        return sendJson(res, 502, {
          error: "Kick did not return the expected tokens.",
        });
      }

      const tokenStorage = {
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        token_type: tokens.token_type,
        expires_in: tokens.expires_in,
        obtained_at: Date.now(),
        scope: tokens.scope,
      };

      await writeFile(
        TOKEN_FILE,
        JSON.stringify(tokenStorage, null, 2),
        { mode: 0o600 }
      );

      return sendJson(res, 200, {
        status: "connected",
        message: "Kick authorization completed successfully.",
        tokenSaved: true,
      });
    } catch {
      return sendJson(res, 500, {
        error: "An internal error occurred during Kick authorization.",
      });
    }
  }

  return sendJson(res, 404, {
    error: "Not Found",
  });
});

server.listen(PORT, () => {
  console.log(`RESPECT Backend running at http://localhost:${PORT}`);
});
