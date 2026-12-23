// Per-guide hero image for Article.image / og:image / twitter:image.
//
// Generated from the audited candidate mapping; the deterministic screens
// (file exists, >= 50k px per Google's Article.image guidance, not an
// -overlay/-infographic text-bearing variant, not SVG because social link
// previews do not reliably render SVG) are re-asserted on every build by
// scripts/check-guide-images.mjs, so an edit here cannot silently ship a
// broken or generic image.
//
// Keyed by guide slug rather than by path: assets are locale-free, so one
// lookup covers all 11 locales without touching 781 generated pages.
//
// alt is the catalogue Product.name for the photo's own slug (the repo
// convention image-basename === slug), with any marketing tagline after an
// em dash removed. Guides listed in GUIDE_IMAGE_EXEMPTIONS publish no
// Article.image on purpose: Article has no required properties, and a photo
// of one product on a head-to-head comparison page would misrepresent the
// marked-up content. Add a real composite, then move the slug out of here.

export interface GuideImage {
	src: string;
	alt: string;
	/** Measured from the shipped bytes, so og:image:width/height need no runtime probe. */
	width: number;
	height: number;
}

export const GUIDE_IMAGE_EXEMPTIONS: Record<string, string> = {
	"awwa-c502-c503-vs-en-14461-fire-hydrants": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"b2b-valve-sourcing-checklist": "no candidate photo on file (NO_CANDIDATE)",
	"cross-border-procurement-risk-whitepaper": "no candidate photo on file (NO_CANDIDATE)",
	"fire-protection-market-data-report-2026": "no candidate photo on file (NO_CANDIDATE)",
	"gate-valve-vs-butterfly-valve-fire-protection": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"latinamerica-certification-requirements-fire-valves": "no candidate photo on file (NO_CANDIDATE)",
	"pressure-sustaining-vs-pressure-reducing-valve-guide": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-american-avk": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-avk-latinamerica": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-ca-fire": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-forede": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-mueller": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-tupy": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
	"wanlian-fluid-vs-zhiyuan": "comparison article: needs a two-product composite image, a single-product photo cannot represent it",
};

const GUIDE_IMAGES: Record<string, GuideImage> = {
	"antifreeze-anti-collision-fire-hydrant-guide": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant (SS100/65)", width: 1600, height: 1600 },
	"api-598-valve-pressure-test-guide": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"backflow-prevention-guide": { src: "/assets/products/anti-pollution-backflow-preventer-hs41x.webp", alt: "Anti-Pollution Backflow Preventer (HS41X-16)", width: 1000, height: 1000 },
	"bellows-seal-gate-valve-guide": { src: "/assets/products/flange-manual-bellows-gate-valve.webp", alt: "Flanged Manual Bellows Seal Gate Valve", width: 1600, height: 1600 },
	"brass-ball-valve-selection-guide": { src: "/assets/products/brass-ball-valve-threaded.webp", alt: "Brass Threaded Ball Valve", width: 1000, height: 1000 },
	"butterfly-valve-selection-guide": { src: "/assets/products/wafer-type-butterfly-valve-d71x.webp", alt: "Ductile Iron Rubber Lined Wafer Butterfly Valve (D71X)", width: 1600, height: 1600 },
	"ce-en12845-fire-protection-compliance": { src: "/assets/products/suction-vortex-preventer-en12845.webp", alt: "Austenitic Stainless Steel Suction Vortex Preventer", width: 1000, height: 1000 },
	"check-valve-types-guide": { src: "/assets/products/spherical-ball-check-valve-hq44x.webp", alt: "Spherical Cast Iron Ball Check Valve (HQ44X-16)", width: 1600, height: 1600 },
	"china-valve-supplier-quote-guide": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"commercial-building-sprinkler-system-bom-guide": { src: "/assets/products/wet-alarm-check-valve-zsfz-150.webp", alt: "Wet Alarm Check Valve ZSFZ 150", width: 550, height: 550 },
	"deluge-valve-selection-guide": { src: "/assets/products/deluge-alarm-valve-zsfm.webp", alt: "Deluge Alarm Valve Group (ZSFM Series)", width: 1000, height: 1000 },
	"detect-fake-valves-fire-equipment-counterfeits": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"dry-alarm-valve-zsfc-guide": { src: "/assets/products/dry-alarm-valve-zsfc.webp", alt: "Dry Alarm Valve (ZSFC Series)", width: 1024, height: 1024 },
	"electromagnetic-flow-meter-selection-guide": { src: "/assets/products/smart-electromagnetic-flow-meter.webp", alt: "Smart Electromagnetic Flow Meter (DN100)", width: 1000, height: 1000 },
	"esfr-sprinkler-system-guide": { src: "/assets/products/esfr-sprinkler-head.webp", alt: "ESFR Early Suppression Fast Response Sprinkler", width: 1024, height: 1024 },
	"factory-direct-vs-distributor-cost-structure": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"us-import-duty-fire-valves-hydrants": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant SS100/65", width: 1600, height: 1600 },
	"china-fire-valve-model-code-crosswalk": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"fire-valve-pressure-rating-standards": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"incoterms-for-fire-protection-imports": { src: "/assets/products/overground-fire-hydrant-ssf100-65-1-6.webp", alt: "Overground Fire Hydrant SSF100-65-1.6", width: 1000, height: 1000 },
	"fire-protection-valve-standards-map": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"fire-department-connection-siamese-guide": { src: "/assets/products/sqd100-1-6-fire-pump-adapter.webp", alt: "SQD100-1.6 Fire Pump Adapter (Siamese Connection)", width: 1423, height: 1600 },
	"fire-extinguisher-selection-guide": { src: "/assets/products/abc-dry-powder-fire-extinguisher-5kg.webp", alt: "ABC Dry Powder Fire Extinguisher (5kg)", width: 1246, height: 1600 },
	"fire-hose-buying-guide": { src: "/assets/products/fire-hose-pvc-rubber-lining-8-65.jpg", alt: "PVC Rubber Lining Layflat Fire Hose (Model 8-65)", width: 750, height: 750 },
	"fire-hose-coupling-standards-guide": { src: "/assets/products/storz-coupling-2-5inch-aluminum.webp", alt: "Aluminum Storz Fire Coupling (2.5\" · German Standard)", width: 1600, height: 1600 },
	"fire-hose-reel-cabinet-guide": { src: "/assets/products/fire-hose-reel-jpso8-19.jpg", alt: "Carbon Steel Fire Hose Reel Accessories Set (JPS0.8-19)", width: 480, height: 480 },
	"fire-hydrant-valve-standards-guide": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant (SS100/65)", width: 1600, height: 1600 },
	"fire-pump-room-valves-guide": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"fire-pump-suction-water-tank-guide": { src: "/assets/products/suction-vortex-preventer-en12845.webp", alt: "Austenitic Stainless Steel Suction Vortex Preventer", width: 1000, height: 1000 },
	"fire-sprinkler-control-valve-types": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"fire-sprinkler-head-selection-guide": { src: "/assets/products/glass-bulb-fire-sprinkler-zst.webp", alt: "Glass Bulb Fire Sprinkler (ZST Series)", width: 1000, height: 1000 },
	"fire-sprinkler-system-valves-guide": { src: "/assets/products/wet-alarm-check-valve-zsfz-150.webp", alt: "Wet Alarm Check Valve ZSFZ 150", width: 550, height: 550 },
	"fire-sprinkler-system-wet-dry-preaction": { src: "/assets/05_sprinklers_alarms/sprinkler_p32_head_white.png", alt: "Glass Bulb Sprinkler (ZST)", width: 870, height: 363 },
	"fire-valve-compliance-documents": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"fire-valve-maintenance-spares-guide": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"fire-water-cannon-buying-guide": { src: "/assets/06_extinguishing_cannons/cannon_p45.webp", alt: "Auto-Tracking Cannon (ZDMS)", width: 1600, height: 1094 },
	"fire-water-monitor-selection-guide": { src: "/assets/products/manual-fire-water-cannon-ps.webp", alt: "Manual Fire Water Monitor (PS Series)", width: 1000, height: 1000 },
	"flange-standard-guide-ansi-din-jis": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"fm-approved-deluge-valve-manufacturers": { src: "/assets/products/deluge-alarm-valve-zsfm.webp", alt: "Deluge Alarm Valve Group (ZSFM Series)", width: 1000, height: 1000 },
	"foam-deluge-system-guide": { src: "/assets/products/deluge-alarm-valve-zsfm.webp", alt: "Deluge Alarm Valve Group (ZSFM Series)", width: 1000, height: 1000 },
	"foam-proportioning-system-guide": { src: "/assets/products/foam-fire-hydrant-cabinet-psg30.webp", alt: "Foam Fire Hydrant Cabinet (PSG30 Series)", width: 1000, height: 1000 },
	"grooved-fire-protection-valves-guide": { src: "/assets/products/d381x-16q-grooved-butterfly-valve.webp", alt: "D381X-16Q Grooved Butterfly Valve (Worm Gear)", width: 1600, height: 1600 },
	"how-to-choose-a-fire-hydrant": { src: "/assets/products/indoor-fire-hydrant-head-sn65.jpg", alt: "Indoor Fire Hydrant Head SN65", width: 1280, height: 1596 },
	"how-to-choose-ul-listed-fire-valves": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"how-to-verify-chinese-valve-supplier": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant (SS100/65)", width: 1600, height: 1600 },
	"hvac-digital-balancing-valve-guide": { src: "/assets/products/sp45f-flange-digital-balancing-valve.webp", alt: "SP45F Flange Digital Balancing Valve", width: 1600, height: 1600 },
	"hydraulic-control-valve-model-code-guide": { src: "/assets/products/pressure-reducing-valve-500x-dn50.webp", alt: "500X Pressure Reducing Valve", width: 1000, height: 1000 },
	"municipal-fire-water-main-upgrade-guide": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant (SS100/65)", width: 1600, height: 1600 },
	"municipal-water-fire-infrastructure-latinamerica": { src: "/assets/products/overground-fire-hydrant-ss100.webp", alt: "Overground Antifreeze Fire Hydrant (SS100/65)", width: 1600, height: 1600 },
	"nfpa-fire-protection-standards-guide": { src: "/assets/products/wet-alarm-check-valve-zsfz-150.webp", alt: "Wet Alarm Check Valve ZSFZ 150", width: 550, height: 550 },
	"osy-gate-valve-guide": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"pre-action-alarm-valve-zsfy-guide": { src: "/assets/products/pre-action-alarm-system-zsfy.jpg", alt: "Pre-action Deluge Alarm System (ZSFY Series)", width: 300, height: 300 },
	"pressure-reducing-valve-guide": { src: "/assets/products/adjustable-pressure-reducing-valve-500x.webp", alt: "Hydraulic Adjustable Pressure Reducing Valve (500X)", width: 1600, height: 1600 },
	"sluice-valve-selection-guide": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"smart-fire-hydrant-iot-monitoring-guide": { src: "/assets/products/iot-smart-ground-fire-hydrant-ss100zn.webp", alt: "IoT Smart Ground Fire Hydrant (SS100/65-1.6ZN)", width: 1600, height: 1600 },
	"solenoid-operated-fire-water-valve-guide": { src: "/assets/products/groove-solenoid-control-gate-valve-gkzf1.webp", alt: "Groove Solenoid Control Gate Valve (GKZF-1)", width: 2048, height: 2048 },
	"standpipe-system-classes-hose-valve-guide": { src: "/assets/products/indoor-fire-hydrant-head-sn65.jpg", alt: "Indoor Fire Hydrant Head SN65", width: 1280, height: 1596 },
	"top-china-fire-valve-manufacturers": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"ul-fm-ulc-ce-cccf-approval-marks": { src: "/assets/products/ul-fm-resilient-seat-osy-gate-valve.webp", alt: "Fire Protection Resilient Seated OS&Y Gate Valve", width: 1600, height: 1600 },
	"underground-fire-hydrant-installation-guide": { src: "/assets/products/underground-fire-hydrant-sa.webp", alt: "Underground Fire Hydrant (SA Series)", width: 1024, height: 1024 },
	"valve-body-material-selection-guide": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"valve-face-to-face-dimension-guide": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"valve-sizing-flow-velocity-pressure-drop-guide": { src: "/assets/products/resilient-seat-flanged-gate-valve-z41x.webp", alt: "Ductile Iron Resilient Seat Flanged Gate Valve (Z41X)", width: 1600, height: 1600 },
	"water-flow-indicator-guide": { src: "/assets/products/water-flow-indicator-zsjz.png", alt: "Vane Type Water Flow Indicator (ZSJZ Series)", width: 560, height: 560 },
	"water-hammer-protection-fire-water-systems": { src: "/assets/products/spherical-ball-check-valve-hq44x.webp", alt: "Spherical Cast Iron Ball Check Valve (HQ44X-16)", width: 1600, height: 1600 },
	"water-level-control-valve-guide": { src: "/assets/products/hydraulic-water-level-control-valve-f745x.webp", alt: "Hydraulic Water Level Control Valve (F745X)", width: 1600, height: 1600 },
	"y-strainer-selection-guide": { src: "/assets/products/telescopic-y-strainer-sgl41h.webp", alt: "Telescopic Y-Strainer (SGL41H)", width: 1000, height: 1000 },
};

/** Hero image for a guide, or undefined when the guide is deliberately exempt. */
export function guideImageBySlug(slug: string | undefined | null): GuideImage | undefined {
	if (!slug) return undefined;
	return GUIDE_IMAGES[slug];
}

export const guideImageCount = Object.keys(GUIDE_IMAGES).length;
export const guideExemptCount = Object.keys(GUIDE_IMAGE_EXEMPTIONS).length;
