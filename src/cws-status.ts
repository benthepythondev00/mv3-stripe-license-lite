export interface CwsV2ItemStatus {
  publishedVersion: string | null;
  submittedVersion: string | null;
  submittedState: string | null;
}

export async function fetchCwsV2Status(
  publisherId: string,
  itemId: string,
  accessToken: string,
  fetchFn: typeof fetch = globalThis.fetch
): Promise<CwsV2ItemStatus> {
  const url = `https://chromewebstore.googleapis.com/v2/publishers/${encodeURIComponent(
    publisherId
  )}/items/${encodeURIComponent(itemId)}:fetchStatus`;
  const res = await fetchFn(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`CWS API v2 fetchStatus failed (${res.status})`);
  }
  const data = (await res.json()) as {
    publishedItemRevisionStatus?: { distributionChannels?: Array<{ crxVersion?: string }> };
    submittedItemRevisionStatus?: {
      state?: string;
      distributionChannels?: Array<{ crxVersion?: string }>;
    };
  };
  return {
    publishedVersion:
      data.publishedItemRevisionStatus?.distributionChannels?.find((c) => c.crxVersion)
        ?.crxVersion ?? null,
    submittedVersion:
      data.submittedItemRevisionStatus?.distributionChannels?.find((c) => c.crxVersion)
        ?.crxVersion ?? null,
    submittedState: data.submittedItemRevisionStatus?.state ?? null,
  };
}
