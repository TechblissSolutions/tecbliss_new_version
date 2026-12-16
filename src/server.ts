import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// V1 flat-URL → V2 path rewrites (applied after .html stripping).
const V1_PATH_MAP: Record<string, string> = {
  "/aws-cloud-services": "/aws/aws-cloud-services",
  "/aws-cloud-migration-services": "/aws/aws-cloud-migration-services",
  "/aws-database-services": "/aws/aws-database-services",
  "/aws-ec2-services": "/aws/aws-ec2-services",
  "/aws-hosting-services": "/aws/aws-hosting-services",
  "/aws-s3-services": "/aws/aws-s3-services",
  "/google-workspace-business-starter": "/google-workspace/google-workspace-business-starter",
  "/google-workspace-business-standard": "/google-workspace/google-workspace-business-standard",
  "/google-workspace-business-plus": "/google-workspace/google-workspace-business-plus",
  "/google-workspace-enterprise-standard": "/google-workspace/google-workspace-enterprise-standard",
  "/google-workspace-enterprise-plus": "/google-workspace/google-workspace-enterprise-plus",
  "/google-workspace-essentials": "/google-workspace/google-workspace-essentials",
  "/google-workspace-frontline-starter": "/google-workspace/google-workspace-frontline-starter",
  "/google-workspace-frontline-standard": "/google-workspace/google-workspace-frontline-standard",
  "/google-workspace-pricing": "/google-workspace/google-workspace-pricing",
  "/google-workspace-renewal": "/google-workspace/google-workspace-renewal-bangalore",
  "/google-workspace-reseller": "/google-workspace",
  "/google-workspace-comparison": "/google-workspace/google-workspace-pricing",
  "/google-workspace-education": "/google-workspace/google-workspace-pricing",
  "/microsoft-365-business-basic": "/microsoft-365/microsoft-365-business-basic",
  "/microsoft-365-business-standard": "/microsoft-365/microsoft-365-business-standard",
  "/microsoft-365-business-premium": "/microsoft-365/microsoft-365-business-premium",
  "/microsoft-365-enterprise-e1": "/microsoft-365/microsoft-365-enterprise-e1",
  "/microsoft-365-enterprise-e3": "/microsoft-365/microsoft-365-enterprise-e3",
  "/microsoft-365-enterprise-e5": "/microsoft-365/microsoft-365-enterprise-e5",
  "/microsoft-365-frontline-f1": "/microsoft-365/microsoft-365-frontline-f1",
  "/microsoft-365-frontline-f3": "/microsoft-365/microsoft-365-frontline-f3",
  "/microsoft-365": "/microsoft-365/comparison",
  "/m365-pricing": "/microsoft-365/comparison",
  "/m365-comparison": "/microsoft-365/comparison",
  "/m365-education": "/microsoft-365/comparison",
  "/google-workspace/india/google-workspace-reseller-india": "/google-workspace/google-workspace-reseller-delhi",
  "/ai-agents": "/ai-agents-solution",
  "/ai-influencers": "/ai-influencers-solution",
  "/branding": "/branding-o-r-m",
  "/celebrity-endorsements": "/celebrity-influencer-collaborations",
  "/chatbot": "/chatbot-solution",
  "/cloud-telephony": "/cloud-telephony-solution",
  "/commercial-corporate": "/commercial-corporate-videos",
  "/cro": "/conversion-rate-optimization",
  "/custom-development": "/ecommerce-solution",
  "/data-migration": "/data-migration-solution",
  "/ecommerce-marketing": "/ecommerce-marketing-solution",
  "/ecommerce-website": "/ecommerce-solution",
  "/employee-training": "/employee-training-solution",
  "/endtoend-support": "/end-to-end-support",
  "/g-suit-training": "/g-suite-training-solution",
  "/graphics": "/graphics-solution",
  "/high-production": "/high-production-cinematic",
  "/home-cyber-security": "/cyber-security",
  "/hybrid": "/hybrid-cloud",
  "/inbound-content": "/inbound-content-marketing",
  "/internet-lease-line": "/internet-leased-line-solution",
  "/ivr": "/cloud-telephony-solution",
  "/lead-generation": "/lead-generation-solution",
  "/mobile-app": "/mobile-app-solution",
  "/mpsl": "/mpls-solution",
  "/performance-marketing": "/performance-marketing-solution",
  "/seo": "/seo-solution",
  "/setup-implementation": "/setup-implementation-solution",
  "/sip-trunk": "/sip-trunk-solution",
  "/social-media-marketing": "/social-media-marketing-solution",
  "/social-media": "/social-media-management",
  "/ugcsocial-media": "/ugc-social-media-videos",
  "/website": "/website-solution",
  "/zoho-mail-pricing": "/zoho-mail",
  "/ad-campaign": "/outreach-campaign",
  "/about": "/",
  "/career": "/",
  "/customers": "/",
  "/error": "/",
  "/faq": "/",
  "/gallery": "/",
  "/partner": "/",
  "/temp": "/",
  "/terms-and-conditions": "/",
};

// Strip .html and rewrite V1 paths to V2 equivalents (no HTTP redirect — internal rewrite only).
function rewriteV1Path(request: Request): Request {
  const url = new URL(request.url);
  if (url.pathname.endsWith(".html")) {
    url.pathname = url.pathname.slice(0, -5);
  }
  const mapped = V1_PATH_MAP[url.pathname];
  if (mapped) url.pathname = mapped;
  if (url.toString() === request.url) return request;
  return new Request(url.toString(), request);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(rewriteV1Path(request), env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
