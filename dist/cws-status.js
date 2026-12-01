export async function fetchCwsV2Status(publisherId, itemId, accessToken, fetchFn = globalThis.fetch) {
    const url = `https://chromewebstore.googleapis.com/v2/publishers/${encodeURIComponent(publisherId)}/items/${encodeURIComponent(itemId)}:fetchStatus`;
    const res = await fetchFn(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) {
        throw new Error(`CWS API v2 fetchStatus failed (${res.status})`);
    }
    const data = (await res.json());
    return {
        publishedVersion: data.publishedItemRevisionStatus?.distributionChannels?.find((c) => c.crxVersion)
            ?.crxVersion ?? null,
        submittedVersion: data.submittedItemRevisionStatus?.distributionChannels?.find((c) => c.crxVersion)
            ?.crxVersion ?? null,
        submittedState: data.submittedItemRevisionStatus?.state ?? null,
    };
}
