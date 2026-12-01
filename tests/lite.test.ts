import { describe, expect, it } from "vitest";
import {
  buildStripePaymentLink,
  checkInstallLicense,
  createInstallKey,
  fetchCwsV2Status,
} from "../src/index.ts";

describe("mv3-stripe-license-lite", () => {
  it("creates Stripe-safe install keys and builds checkout URLs", () => {
    const key = createInstallKey(32);
    expect(key).toMatch(/^[A-Za-z0-9_-]{32}$/);
    const url = buildStripePaymentLink("https://buy.stripe.com/test_demo", key);
    expect(url).toBe(`https://buy.stripe.com/test_demo?client_reference_id=${key}`);
  });

  it("verifies install licenses against /licenses/verify", async () => {
    const mockFetch = (async () =>
      new Response(JSON.stringify({ active: true, plan: "lifetime" }), {
        status: 200,
      })) as unknown as typeof fetch;
    const res = await checkInstallLicense("https://api.example.com", "demo", "k".repeat(24), mockFetch);
    expect(res.active).toBe(true);
    expect(res.plan).toBe("lifetime");
  });

  it("parses Chrome Web Store API v2 fetchStatus payloads", async () => {
    const mockFetch = (async () =>
      new Response(
        JSON.stringify({
          publishedItemRevisionStatus: { distributionChannels: [{ crxVersion: "1.2.0" }] },
          submittedItemRevisionStatus: {
            state: "PENDING_REVIEW",
            distributionChannels: [{ crxVersion: "1.2.1" }],
          },
        }),
        { status: 200 }
      )) as unknown as typeof fetch;
    const status = await fetchCwsV2Status("pub_1", "a".repeat(32), "tok_1", mockFetch);
    expect(status).toEqual({
      publishedVersion: "1.2.0",
      submittedVersion: "1.2.1",
      submittedState: "PENDING_REVIEW",
    });
  });
});
