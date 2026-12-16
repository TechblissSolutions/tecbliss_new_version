// Resolve V1 aliases before matching routes on the server and in the browser.
const V1_PATH_MAP: Record<string, string> = {
  "/aws-cloud-services": "/aws/aws-cloud-services",
  "/aws-cloud-migration-services": "/aws/aws-cloud-migration-services",
  "/aws-database-services": "/aws/aws-database-services",
  "/aws-ec2-services": "/aws/aws-ec2-services",
  "/aws-hosting-services": "/aws/aws-hosting-services",
  "/aws-s3-services": "/aws/aws-s3-services",
  "/aws-reseller": "/aws",
  "/google-workspace-business-starter": "/google-workspace/google-workspace-business-starter",
  "/google-workspace-business-standard": "/google-workspace/google-workspace-business-standard",
  "/google-workspace-business-plus": "/google-workspace/google-workspace-business-plus",
  "/google-workspace-enterprise-standard": "/google-workspace/google-workspace-enterprise-standard",
  "/google-workspace-enterprise-plus": "/google-workspace/google-workspace-enterprise-plus",
  "/google-workspace-essentials": "/google-workspace/google-workspace-essentials",
  "/google-workspace-frontline-starter": "/google-workspace/google-workspace-frontline-starter",
  "/google-workspace-frontline-standard": "/google-workspace/google-workspace-frontline-standard",
  "/google-workspace-pricing": "/google-workspace/google-workspace-pricing",
  "/google-workspace-renewal": "/google-workspace/renewal",
  "/google-workspace-reseller": "/google-workspace/reseller",
  "/google-workspace-comparison": "/google-workspace/comparison",
  "/google-workspace-education": "/google-workspace/education",
  "/google-workspace-best-price": "/ads-landing-page/google-workspace-best-price",
  "/google-workspace-cost-savings": "/ads-landing-page/google-workspace-cost-savings",
  "/google-workspace-enterprise-partner": "/ads-landing-page/google-workspace-enterprise-partner",
  "/google-workspace-zero-downtime-migration": "/ads-landing-page/google-workspace-zero-downtime-migration",
  "/microsoft-365-business-basic": "/microsoft-365/microsoft-365-business-basic",
  "/microsoft-365-business-standard": "/microsoft-365/microsoft-365-business-standard",
  "/microsoft-365-business-premium": "/microsoft-365/microsoft-365-business-premium",
  "/microsoft-365-enterprise-e1": "/microsoft-365/microsoft-365-enterprise-e1",
  "/microsoft-365-enterprise-e3": "/microsoft-365/microsoft-365-enterprise-e3",
  "/microsoft-365-enterprise-e5": "/microsoft-365/microsoft-365-enterprise-e5",
  "/microsoft-365-frontline-f1": "/microsoft-365/microsoft-365-frontline-f1",
  "/microsoft-365-frontline-f3": "/microsoft-365/microsoft-365-frontline-f3",
  "/m365-pricing": "/microsoft-365/pricing",
  "/m365-comparison": "/microsoft-365/comparison",
  "/m365-education": "/microsoft-365/education",
  "/microsoft-365-reseller": "/microsoft-365",
  "/microsoft-365-renewal": "/microsoft-365",
  "/ai-agents": "/ai-agents-solution",
  "/ai-influencers": "/ai-influencers-solution",
  "/branding": "/branding-o-r-m",
  "/celebrity-endorsements": "/celebrity-influencer-collaborations",
  "/chatbot": "/chatbot-solution",
  "/cloud-telephony": "/cloud-telephony-solution",
  "/commercial-corporate": "/commercial-corporate-videos",
  "/cro": "/conversion-rate-optimization",
  "/custom-development": "/ai-generated-content",
  "/data-migration": "/data-migration-solution",
  "/ecommerce-marketing": "/ecommerce-marketing-solution",
  "/ecommerce-website": "/ecommerce-solution",
  "/employee-training": "/employee-training-solution",
  "/endtoend-support": "/end-to-end-support",
  "/g-suit-training": "/g-suite-training-solution",
  "/graphics": "/graphics-solution",
  "/high-production": "/high-production-cinematic",
  "/home-cyber-security": "/cyber-security",
  "/hybrid": "/hybrid-mail",
  "/inbound-content": "/inbound-content-marketing",
  "/internet-lease-line": "/internet-leased-line-solution",

  "/lead-generation": "/lead-generation-solution",
  "/mobile-app": "/mobile-app-solution",
  "/mpsl": "/mpls-solution",
  "/performance-marketing": "/performance-marketing-solution",
  "/seo": "/seo-solution",
  "/setup-implementation": "/setup-implementation-solution",
  "/sip-trunk": "/sip-trunk-solution",
  "/social-media-marketing": "/social-media-marketing-solution",

  "/ugcsocial-media": "/ugc-social-media-videos",
  "/website": "/website-solution",
  "/ad-campaign": "/outreach-campaign",
  "/career": "/careers",
  "/index": "/",
  "/erp-solutions": "/erp-solution",
  "/saas-solutions": "/saas-solution",
  "/ai-solutions": "/ai-solution",

  // Former WordPress slugs reconciled against the published permalinks.
  "/blog/%f0%9f%8c%9f-e-commerce-product-videos-maximizing-sales-with-techbliss": "/blog/e-commerce-product-videos-maximizing-sales-with-techbliss",
  "/blog/%f0%9f%8c%9f-high-production-cinematic-content-transforming-your-brand-with-techbliss": "/blog/high-production-cinematic-content-transforming-your-brand-with-techbliss",
  "/blog/%f0%9f%8c%9f-commercial-corporate-videos-strengthening-your-brand-with-techbliss": "/blog/commercial-corporate-videos-strengthening-your-brand-with-techbliss",
  "/blog/%f0%9f%8c%9f-ugc-social-media-videos-boosting-your-brand-with-techbliss": "/blog/ugc-social-media-videos-boosting-your-brand-with-techbliss",
  "/blog/%f0%9f%97%9e%ef%b8%8f-creating-tangible-impact-with-media-print-the-techbliss-way": "/blog/creating-tangible-impact-with-media-print-the-techbliss-way",
  "/blog/%f0%9f%8c%9f-brand-awareness-online-reputation-elevating-your-brand-with-techbliss": "/blog/brand-awareness-online-reputation-elevating-your-brand-with-techbliss",
  "/blog/%f0%9f%92%a5-event-exhibition-marketing-elevating-brand-presence-with-techbliss": "/blog/event-exhibition-marketing-elevating-brand-presence-with-techbliss",
  "/blog/%f0%9f%92%a5-leveraging-celebrity-influencer-collaborations-techbliss": "/blog/leveraging-celebrity-influencer-collaborations-techbliss",
  "/blog/%f0%9f%93%b2-simplify-business-calling-with-sip-trunking-techbliss-leads-the-way": "/blog/simplify-business-calling-with-sip-trunking-techbliss-leads-the-way",
  "/blog/%f0%9f%8c%90-streamlined-network-architecture-with-mpls-techbliss-at-the-helm": "/blog/streamlined-network-architecture-with-mpls-techbliss-at-the-helm",
  "/blog/%e2%9a%99%ef%b8%8f-seamless-setup-implementation-services-by-techbliss": "/blog/seamless-setup-implementation-services-by-techbliss",
  "/blog/%f0%9f%8c%90-dedicated-internet-to-match-business-ambition-techbliss-lease-line-solutions": "/blog/dedicated-internet-to-match-business-ambition-techbliss-lease-line-solutions",
  "/blog/%f0%9f%9b%92-supercharge-your-online-store-e-commerce-marketing-with-techbliss": "/blog/supercharge-your-online-store-e-commerce-marketing-with-techbliss",
  "/blog/%f0%9f%9a%80-data-migration-services-by-techbliss-secure-seamless-and-smart": "/blog/data-migration-services-by-techbliss-secure-seamless-and-smart",
  "/blog/%f0%9f%8e%b6-custom-ai-generated-content-songs-photos-videos-revolutionizing-digital-creativity-with-techbliss": "/blog/custom-ai-generated-content-songs-photos-videos-revolutionizing-digital-creativity-with-techbliss",
  "/blog/%f0%9f%93%88-performance-marketing-accelerating-growth-with-data-driven-strategy-powered-by-techbliss": "/blog/performance-marketing-accelerating-growth-with-data-driven-strategy-powered-by-techbliss",
  "/blog/%f0%9f%9b%a0%ef%b8%8f-managed-support-services-by-techbliss-proactive-it-support-for-a-smarter-business": "/blog/managed-support-services-by-techbliss-proactive-it-support-for-a-smarter-business",
  "/blog/%f0%9f%a4%96-ai-influencers-the-future-of-digital-engagement": "/blog/ai-influencers-the-future-of-digital-engagement",
  "/blog/%e2%9a%a1-turn-clicks-into-customers-with-techbliss-cro-services": "/blog/turn-clicks-into-customers-with-techbliss-cro-services",
  "/blog/%f0%9f%9a%80-boost-your-brands-online-presence-with-techbliss-social-media-marketing": "/blog/boost-your-brands-online-presence-with-techbliss-social-media-marketing",
  "/blog/%f0%9f%93%98-empowering-growth-through-employee-training-a-smart-investment-by-techbliss": "/blog/empowering-growth-through-employee-training-a-smart-investment-by-techbliss",
  "/blog/%f0%9f%a4%96-ai-agents-transforming-business-efficiency-with-intelligent-automation-powered-by-techbliss": "/blog/ai-agents-transforming-business-efficiency-with-intelligent-automation-powered-by-techbliss",
  "/blog/%f0%9f%9b%92-e-commerce-website-development-techbliss": "/blog/e-commerce-website-development-techbliss",
  "/blog/%f0%9f%94%8d-supercharge-your-online-presence-with-seo-techbliss": "/blog/supercharge-your-online-presence-with-seo-techbliss",
  "/blog/%f0%9f%a4%96-transforming-business-communication-with-ai-whatsapp-chatbots-powered-by-techbliss": "/blog/transforming-business-communication-with-ai-whatsapp-chatbots-powered-by-techbliss",
};

export function rewriteLegacyPath({ url }: { url: URL }) {
  const original = url.pathname;
  const urlPath = original.replace(/\.html\/?$/i, "");
  const pathname = urlPath === original ? urlPath : urlPath.toLowerCase();
  const city = pathname.match(/^\/(google-workspace|microsoft-365|aws)-(?:reseller|renewal)-[a-z0-9-]+$/);
  const aliasKey = pathname.startsWith("/blog/") ? pathname.replace(/\/$/, "").toLowerCase() : pathname;
  const destination = Object.hasOwn(V1_PATH_MAP, aliasKey)
    ? V1_PATH_MAP[aliasKey]
    : pathname === "/google-workspace-reseller-india"
      ? "/google-workspace/india/google-workspace-reseller-india"
      : city ? `/${city[1]}${pathname}` : pathname;
  if (destination === original || destination === undefined) return;
  const rewritten = new URL(url);
  rewritten.pathname = destination;
  return rewritten;
}
