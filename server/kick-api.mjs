
import { getValidAccessToken } from "./kick-tokens.mjs";
import { kickStreamers } from "./kick-streamers.mjs";

const KICK_CHANNELS_URL =
  "https://api.kick.com/public/v1/channels";

export async function getLiveStreams() {
  const accessToken = await getValidAccessToken();

  const params = new URLSearchParams();

  for (const slug of kickStreamers) {
    params.append("slug", slug);
  }

  const response = await fetch(
    `${KICK_CHANNELS_URL}?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Kick channels request failed with status ${response.status}.`
    );
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Kick returned an unexpected channels response.");
  }

  return result.data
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
}
