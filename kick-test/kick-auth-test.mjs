
import http from "node:http";
import crypto from "node:crypto";

const CLIENT_ID = process.env.KICK_CLIENT_ID;
const CLIENT_SECRET = process.env.KICK_CLIENT_SECRET;

const REDIRECT_URI = "http://localhost:5175";
const CHANNEL_SLUG = "RAYN";

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("Missing Kick credentials.");
  process.exit(1);
}

// Generate OAuth security values (PKCE)
const state = crypto.randomBytes(32).toString("hex");
const codeVerifier = crypto.randomBytes(32).toString("base64url");

const codeChallenge = crypto
  .createHash("sha256")
  .update(codeVerifier)
  .digest("base64url");

const authUrl = new URL("https://id.kick.com/oauth/authorize");

authUrl.searchParams.set("client_id", CLIENT_ID);
authUrl.searchParams.set("response_type", "code");
authUrl.searchParams.set("redirect_uri", REDIRECT_URI);
authUrl.searchParams.set("scope", "channel:read");
authUrl.searchParams.set("state", state);
authUrl.searchParams.set("code_challenge", codeChallenge);
authUrl.searchParams.set("code_challenge_method", "S256");

let finished = false;

const server = http.createServer(async (req, res) => {
  if (finished) {
    res.writeHead(409);
    res.end("Test already completed.");
    return;
  }

  const callbackUrl = new URL(req.url, REDIRECT_URI);

  if (callbackUrl.pathname !== "/") {
    res.writeHead(404);
    res.end("Not found.");
    return;
  }

  const error = callbackUrl.searchParams.get("error");
  const code = callbackUrl.searchParams.get("code");
  const returnedState = callbackUrl.searchParams.get("state");

  if (error) {
    finished = true;
    res.end("Kick authorization was not completed.");
    console.error("Authorization error:", error);
    server.close();
    return;
  }

  if (!code || returnedState !== state) {
    res.writeHead(400);
    res.end("Invalid authorization response.");
    return;
  }

  finished = true;
  res.end("Authorization received. Return to the terminal.");

  try {
    console.log("\nAuthorization received. Requesting token...");

    const tokenResponse = await fetch(
      "https://id.kick.com/oauth/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json"
        },
        body: new URLSearchParams({
          code,
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          redirect_uri: REDIRECT_URI,
          grant_type: "authorization_code",
          code_verifier: codeVerifier
        })
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("Token request failed. HTTP:", tokenResponse.status);
      console.error(
        "Error:",
        tokenData.error_description || tokenData.error || "Unknown error"
      );
      return;
    }

    console.log("Access token received successfully.");

    console.log("\nChecking Kick channel:", CHANNEL_SLUG);

    const channelsUrl = new URL(
      "https://api.kick.com/public/v1/channels"
    );

    channelsUrl.searchParams.append("slug", CHANNEL_SLUG);

    const channelResponse = await fetch(channelsUrl, {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/json"
      }
    });

    const channelData = await channelResponse.json();

    if (!channelResponse.ok) {
      console.error(
        "Channel request failed. HTTP:",
        channelResponse.status
      );
      console.error(
        "Error:",
        channelData.message || channelData.error || "Unknown error"
      );
      return;
    }

    const channels = channelData.data || [];

    if (channels.length === 0) {
      console.log("No channel information returned for:", CHANNEL_SLUG);
      return;
    }

    const channel = channels[0];
    const stream = channel.stream || {};

    console.log("\n========== KICK TEST RESULT ==========");
    console.log("Channel:", channel.slug);
    console.log("Live:", stream.is_live ? "YES" : "NO");
    console.log("Title:", channel.stream_title || "No title");

    if (stream.is_live) {
      console.log("Viewers:", stream.viewer_count ?? "Unavailable");
      console.log("Started:", stream.start_time ?? "Unavailable");
    }

    console.log("======================================");
    console.log("Test completed successfully.");

  } catch (err) {
    console.error("Test failed:", err.message);
  } finally {
    server.close();
  }
});

server.listen(5175, () => {
  console.log("Local Kick test server is ready.");
  console.log("\nOpen this authorization link in your browser:\n");
  console.log(authUrl.toString());
  console.log("\nWaiting for Kick authorization...");
});
