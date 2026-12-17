export const canonicalOrigin = "https://dmvtitleguy.io";

export const redirectingHosts = [
  "www.dmvtitleguy.io",
  // The .io site is canonical. Send the legacy www.com host to the matching
  // .io path without ever moving a customer away from DMVTitleGuy.io.
  "www.dmvtitleguy.com",
];

// This is the single inventory for known path migrations. The Next config and
// the migration verifier both consume it so a new redirect cannot silently
// escape one-hop coverage.
export const legacyPathMappings = [
  ["/home", "/"],
  ["/looking-to-grow-your-business", "/title-company-for-realtors"],
  ["/what-does-a-title-company-do", "/blog/what-does-a-title-company-do"],
  // 2026-08-11: removed /blog/title-search-process-explained → what-does-a-title-company-do
  // That slug is now a live dedicated commercial post in Sanity (no longer a soft-404 map).
  ["/my-blog", "/blog"],
  ["/title-quote", "/calculators/title-quote"],
  ["/blog/alta-homeowner-policy-dmv", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/lender-title-insurance-dmv", "/blog/lender-title-insurance"],
  ["/blog/who-does-title-insurance-protect-dmv", "/title-insurance"],
  ["/blog/sterling-virginia-settlement", "/title-company-sterling-va"],
  ["/closing-costs/virginia", "/virginia-closing-cost-calculator"],
  // 2026-10-20: the contract analyzer's API routes were lost in the April route-group
  // move, so the tool never worked after that. Will chose to hide it; its pages now
  // send agents to the Realtors page.
  ["/agent-tools", "/title-company-for-realtors"],
  ["/agent-tools/contract-analyzer", "/title-company-for-realtors"],
  ["/agent-tools/contract-analyzer/login", "/title-company-for-realtors"],
  ["/agent-tools/contract-analyzer/history", "/title-company-for-realtors"],
  ["/agent-tools/contract-analyzer/pending", "/title-company-for-realtors"],
  ["/agent-tools/admin", "/title-company-for-realtors"],
  // Keep the five pre-existing nested Northern Virginia landing pages live
  // and self-canonical while their Search Console measurement window is open.
  ["/title-company/silver-spring-md", "/title-company-silver-spring-md"],
  ["/title-company/mclean-va", "/title-company-mclean-va"],
  ["/title-company/rockville-md", "/title-company-rockville-md"],
  ["/title-company/bethesda-md", "/title-company-bethesda-md"],
  ["/blog/escrow-services-explained", "/blog/escrow-companies-near-me-dmv"],
  ["/blog/zillow-traffic-data-strategy-real-estate-agents", "/blog/using-zillow-traffic-data-to-close-more-deals"],
  ["/blog/title-insurance-vs-homeowners-insurance", "/blog/homeowners-insurance-vs-title-insurance"],
  ["/blog/title-insurance-commercial-real-estate", "/blog/commercial-real-estate-title-insurance"],
  ["/blog/extended-vs-standard-title-insurance", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/title-insurance-requirements-dmv", "/blog/title-insurance-requirements-dc-md-va"],
  ["/blog/title-insurance-requirements-dmv-comparison", "/blog/title-insurance-requirements-dc-md-va"],
  ["/blog/choose-right-title-company-dmv", "/blog/how-to-choose-a-title-company-in-virginia-maryland-or-dc"],
  ["/blog/settlement-costs-buyers-sellers", "/blog/closing-costs-dmv-buyers-sellers"],
  ["/blog/understanding-closing-costs-dmv", "/blog/closing-costs-dmv-buyers-sellers"],
  ["/blog/understanding-title-commitments-agents", "/blog/how-to-read-a-title-commitment"],
  ["/blog/title-insurance-first-time-buyers-dmv", "/blog/first-time-homebuyer-closing-tax-breaks-dmv"],
  ["/title-company/herndon", "/title-company-herndon-va"],
  ["/title-company/falls-church-va", "/title-company-falls-church-va"],
  ["/closing-cost-calculator-maryland", "/maryland-closing-cost-calculator"],
  // 2026-10-26: buyer "title company" searches belong on the buyer pages, not the
  // investor title-search guides they used to redirect to.
  ["/title-company-vienna-va", "/title-company/vienna-va"],
  ["/title-company-fairfax-va", "/title-company/fairfax-va"],
  ["/blog/title-company-vienna-va", "/title-company/vienna-va"],
  ["/blog/title-settlement-fee", "/blog/what-is-a-title-settlement-fee"],
  // 2026-10-16: duplicate-topic posts consolidated into the strongest page per cluster
  // (most Search Console impressions, or the fuller guide when neither had any).
  ["/blog/enhanced-title-insurance-vs-standard", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/standard-vs-enhanced-title-insurance", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/standard-vs-extended-title-insurance", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/title-insurance-enhanced-vs-standard", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/what-is-enhanced-title-insurance", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/alta-homeowner-policy", "/blog/enhanced-vs-standard-title-insurance"],
  ["/blog/lenders-title-insurance-vs-owners-title-insurance", "/title-insurance"],
  ["/blog/owners-policy-vs-lenders-policy", "/title-insurance"],
  ["/blog/lenders-title-insurance", "/blog/lender-title-insurance"],
  ["/blog/what-is-lenders-title-insurance", "/blog/lender-title-insurance"],
  ["/blog/homeowners-title-insurance", "/title-insurance"],
  ["/blog/settlement-closing-fee", "/blog/what-is-a-title-settlement-fee"],
  // 2026-12-17 (Will: "consolidate the multi-state hub into the Virginia title-insurance cost post"):
  // the VA/MD/DC hub and the VA post split the same searches at #39-58; the hub now 301s to the VA post,
  // and the older how-much duplicate lands there in one hop. MD and DC keep their own cost pages.
  ["/blog/how-much-does-title-insurance-cost", "/blog/title-insurance-cost-virginia"],
  ["/blog/title-insurance-cost-virginia-maryland", "/blog/title-insurance-cost-virginia"],
  ["/title-insurance-cost-virginia", "/blog/title-insurance-cost-virginia"],
  ["/closing-costs-maryland-2026", "/blog/closing-costs-maryland-2026"],
  ["/title-and-settlement-services", "/why-choose-us"],
  ["/closing-costs-maryland", "/closing-costs/maryland"],
  ["/closing-costs-dc", "/closing-costs/dc"],
  ["/who-pays-closing-costs-in-virginia", "/blog/who-pays-closing-costs-in-virginia"],
  ["/closing-costs-in-virginia-2026", "/blog/closing-costs-virginia"],
  ["/title-company-maryland", "/closing-costs/maryland"],
  ["/what-is-lenders-title-insurance", "/blog/lender-title-insurance"],
  ["/lenders-title-insurance-vs-owners-title-insurance", "/title-insurance"],
  ["/settlement-company-fairfax-county", "/blog/settlement-company-fairfax-county"],
  ["/blog/what-is-a-title-search", "/title-insurance"],
  ["/blog/what-is-title-insurance", "/title-insurance"],
  ["/blog/virginia-settlement-closing-process-explained", "/blog/what-happens-at-closing-real-estate"],
  // 2026-10-23 prune (Will "do it"): duplicates Google declined to index ("Crawled - currently
  // not indexed") merged into the strongest page per topic. Plan: dmvtitleguy/prune/prune-plan-2026-10-23.csv
  ["/blog/title-company-alexandria-va", "/title-company-alexandria-va"],
  ["/blog/title-company-arlington-va", "/title-company-arlington-va"],
  ["/blog/title-company-bethesda-md", "/title-company-bethesda-md"],
  ["/blog/title-company-fairfax-va", "/title-company-fairfax-county-va"],
  ["/blog/title-company-fairfax-county-va", "/title-company-fairfax-county-va"],
  ["/blog/title-company-falls-church-va", "/title-company-falls-church-va"],
  ["/blog/title-company-loudoun-county-va", "/title-company-loudoun-county-va"],
  ["/blog/title-company-mclean-va", "/title-company-mclean-va"],
  ["/blog/title-company-springfield-va", "/title-company-springfield-va"],
  ["/blog/title-company-sterling-va", "/title-company-sterling-va"],
  ["/blog/title-company-woodbridge-va", "/title-company-woodbridge-va"],
  ["/blog/title-companies-fredericksburg-va", "/title-company-fredericksburg-va"],
  ["/blog/real-estate-closing-company-dc", "/title-company-washington-dc"],
  ["/closing-costs-arlington-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-mclean-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-vienna-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-reston-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-woodbridge-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-fredericksburg-va", "/virginia-closing-cost-calculator"],
  ["/closing-costs-bowie-md", "/maryland-closing-cost-calculator"],
  ["/closing-costs-gaithersburg-md", "/maryland-closing-cost-calculator"],
  ["/closing-costs-washington-dc", "/dc-closing-cost-calculator"],
  ["/blog/why-is-title-insurance-so-expensive", "/blog/why-is-title-insurance-so-expensive-what-dmv-buyers-are-actually-paying-for"],
  ["/blog/what-happens-at-closing", "/blog/what-happens-at-closing-real-estate"],
  ["/blog/closing-costs-in-virginia-2026", "/blog/closing-costs-virginia"],
  ["/blog/closing-costs-maryland", "/blog/closing-costs-maryland-2026"],
  ["/blog/closing-costs-dc", "/closing-costs/dc"],
  ["/blog/real-estate-wire-fraud-dmv", "/blog/understanding-wire-fraud-real-estate"],
  ["/blog/virginia-residential-sales-contract", "/blog/virginia-real-estate-contract"],
  ["/blog/first-time-homebuyer-guide-dmv", "/blog/first-time-homebuyer-closing-tax-breaks-dmv"],
  ["/blog/title-companies-new-construction", "/blog/title-insurance-new-construction"],
  ["/blog/construction-loans-maryland", "/blog/construction-loan-title-insurance"],
  ["/blog/1031-exchange-guide-investors", "/investor-title-services"],
  ["/blog/title-companies-in-northern-virginia", "/blog/title-company-northern-virginia"],
  ["/blog/best-title-company-near-me", "/blog/title-companies-near-me"],
  ["/blog/settlement-company-near-me", "/blog/title-companies-near-me"],
  ["/blog/how-to-choose-right-title-company-dmv", "/blog/how-to-choose-a-title-company-in-virginia-maryland-or-dc"],
  ["/blog/buyer-closing-cost-calculator-estimating-real-estate-fees", "/calculators"],
  ["/blog/closing-cost-estimator", "/calculators"],
  ["/blog/seller-net-sheet", "/calculators/seller-net-sheet"],
  ["/blog/net-sheet-calculator-dmv", "/calculators/seller-net-sheet"],
  ["/blog/title-quote", "/calculators/title-quote"],
  ["/blog/difference-between-lenders-and-owners-title-insurance", "/title-insurance"],
  ["/blog/who-does-title-insurance-protect", "/title-insurance"],
  ["/blog/homeowner-title-insurance", "/title-insurance"],
  ["/blog/common-title-defects-protection", "/title-insurance"],
  ["/blog/title-search-vs-title-insurance", "/title-insurance"],
  ["/blog/property-ownership-verification-title-searches", "/blog/what-does-a-title-company-do"],
  ["/blog/title-insurance-real-estate-lenders-dmv", "/blog/lender-title-insurance"],
];

export function slashForms(source) {
  return source === "/" ? [source] : [source, `${source}/`];
}
