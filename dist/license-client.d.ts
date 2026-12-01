export interface LiteVerifyResult {
    active: boolean;
    plan?: "monthly" | "lifetime";
    checkedAt: number;
}
export declare function createInstallKey(length?: number): string;
export declare function buildStripePaymentLink(paymentLinkUrl: string, installKey: string): string;
export declare function checkInstallLicense(serverBaseUrl: string, productKey: string, installKey: string, fetchFn?: typeof fetch): Promise<LiteVerifyResult>;
