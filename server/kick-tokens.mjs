
import {
  readFile,
  writeFile,
  rename,
} from "node:fs/promises";

import { fileURLToPath } from "node:url";
import { config } from "./config.mjs";

const TOKEN_FILE = fileURLToPath(
  new URL("./kick-tokens.json", import.meta.url)
);

const REFRESH_BEFORE_EXPIRY = 5 * 60 * 1000;

async function saveTokens(tokens) {
  const temporaryFile = `${TOKEN_FILE}.tmp`;

  await writeFile(
    temporaryFile,
    JSON.stringify(tokens, null, 2),
    { mode: 0o600 }
  );

  await rename(temporaryFile, TOKEN_FILE);
}

export async function getValidAccessToken() {
  const storedTokens = JSON.parse(
    await readFile(TOKEN_FILE, "utf8")
  );

  const expiresAt =
    storedTokens.obtained_at +
    storedTokens.expires_in * 1000;

  const shouldRefresh =
    Date.now() >= expiresAt - REFRESH_BEFORE_EXPIRY;

  if (!shouldRefresh) {
    return storedTokens.access_token;
  }

  const response = await fetch(
    "https://id.kick.com/oauth/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: config.kick.clientId,
        client_secret: config.kick.clientSecret,
        refresh_token: storedTokens.refresh_token,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Kick token refresh failed with status ${response.status}.`
    );
  }

  const refreshedTokens = await response.json();

  if (
    !refreshedTokens.access_token ||
    !refreshedTokens.refresh_token ||
    !refreshedTokens.expires_in
  ) {
    throw new Error("Kick returned an incomplete token response.");
  }

  const updatedTokens = {
    access_token: refreshedTokens.access_token,
    refresh_token: refreshedTokens.refresh_token,
    token_type: refreshedTokens.token_type,
    expires_in: refreshedTokens.expires_in,
    obtained_at: Date.now(),
    scope: refreshedTokens.scope ?? storedTokens.scope,
  };

  await saveTokens(updatedTokens);

  return updatedTokens.access_token;
}
