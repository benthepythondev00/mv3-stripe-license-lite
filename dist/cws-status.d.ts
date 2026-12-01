export interface CwsV2ItemStatus {
    publishedVersion: string | null;
    submittedVersion: string | null;
    submittedState: string | null;
}
export declare function fetchCwsV2Status(publisherId: string, itemId: string, accessToken: string, fetchFn?: typeof fetch): Promise<CwsV2ItemStatus>;
