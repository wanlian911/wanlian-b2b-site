// Locale 常量与路径工具（N 语言驱动）
// 默认语言（en）始终位于根路径（SEO 资产零回归）；其他语言使用 /xx/ 前缀子目录。
// 新增语言只需：1) 扩展 Locale 类型  2) 在下方映射表中登记  3) 提供页面与字典。

export type Locale = 'en' | 'es' | 'ru' | 'fr' | 'ar' | 'pt' | 'de' | 'tr' | 'id' | 'vi' | 'th';

import { productsArBySlug } from '../utils/products.ar';
import { productsDeBySlug } from '../utils/products.de';
import { productsEsBySlug } from '../utils/products.es';
import { productsFrBySlug } from '../utils/products.fr';
import { productsIdBySlug } from '../utils/products.id';
import { productsPtBySlug } from '../utils/products.pt';
import { productsRuBySlug } from '../utils/products.ru';
import { productsThBySlug } from '../utils/products.th';
import { productsTrBySlug } from '../utils/products.tr';
import { productsViBySlug } from '../utils/products.vi';

export const DEFAULT_LOCALE: Locale = 'en';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'es', 'ru', 'fr', 'ar', 'pt', 'de', 'tr', 'id', 'vi', 'th'];

/** 非默认语言（URL 带前缀）。 */
export const PREFIXED_LOCALES: Locale[] = SUPPORTED_LOCALES.filter(locale => locale !== DEFAULT_LOCALE);

/** 语言自称（用于语言切换器与 hreflang 提示）。 */
export const LOCALE_LABEL: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  ru: 'Русский',
  fr: 'Français',
  ar: 'العربية',
  pt: 'Português',
  de: 'Deutsch',
  tr: 'Türkçe',
  id: 'Bahasa Indonesia',
  vi: 'Tiếng Việt',
  th: 'ไทย',
};

/** 书写方向（RTL 语言预留）。 */
export const LOCALE_DIR: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  es: 'ltr',
  ru: 'ltr',
  fr: 'ltr',
  ar: 'rtl',
  pt: 'ltr',
  de: 'ltr',
  tr: 'ltr',
  id: 'ltr',
  vi: 'ltr',
  th: 'ltr',
};

/** hreflang 值。 */
export const LOCALE_HREFLANG: Record<Locale, string> = {
  en: 'en',
  es: 'es',
  ru: 'ru',
  fr: 'fr',
  ar: 'ar',
  pt: 'pt',
  de: 'de',
  tr: 'tr',
  id: 'id',
  vi: 'vi',
  th: 'th',
};

/** 语言在 URL 中的目录前缀：默认语言无前缀，其余带 /xx 前缀。 */
export const LOCALE_PREFIX: Record<Locale, string> = {
  en: '',
  es: '/es',
  ru: '/ru',
  fr: '/fr',
  ar: '/ar',
  pt: '/pt',
  de: '/de',
  tr: '/tr',
  id: '/id',
  vi: '/vi',
  th: '/th',
};

/** 根据当前路径推导语言。 */
export function localeFromPath(pathname: string): Locale {
  for (const locale of PREFIXED_LOCALES) {
    const prefix = LOCALE_PREFIX[locale];
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return locale;
  }
  return DEFAULT_LOCALE;
}

/** 为指定语言生成带前缀的路径（默认语言保持原样）。 */
export function localizePath(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname === '' ? '/' : pathname;
  const base = pathname === '/' || pathname === '' ? '/' : pathname;
  return `${LOCALE_PREFIX[locale]}${base}`;
}

/** 去掉语言前缀，返回该页面在默认语言（根路径）下的地址。 */
export function stripLocale(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname === '' ? '/' : pathname;
  const prefix = LOCALE_PREFIX[locale];
  const rest = pathname.replace(new RegExp(`^${prefix}/?`), '');
  return rest === '' ? '/' : `/${rest}`;
}

/**
 * 各语言已提供翻译的页面（前缀匹配）。
 * '/' 仅精确匹配首页；其余条目（如 '/products/'）前缀匹配，覆盖该前缀下全部子路径。
 * 用于避免语言切换/页脚链接指向尚未翻译的 404 页面，并驱动 hreflang 输出。
 */
const TRANSLATED_PREFIXES: Record<Locale, string[]> = {
  en: ['/'],
  es: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  ru: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  // FR 全量：核心 14 页 + 29 指南 + blog/tags + 内容工厂静态页。
  fr: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
  ],
  // AR 全量：核心 14 页 + 29 篇指南 + blog/tags + 内容工厂静态页（RTL）。
  ar: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
  ],
  // PT-BR 全量：核心 14 页 + 38 篇指南 + blog/tags + 内容工厂静态页。
  pt: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  // DE 全量：核心 14 页 + 38 篇指南 + blog/tags + 内容工厂静态页。
  de: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  // TR 全量：核心 14 页 + 38 篇指南 + blog/tags + 内容工厂静态页。
  tr: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  // ID 全量：核心页、45 款产品、38 篇指南、blog/tags 与内容工厂页。
  id: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/backflow-prevention/',
    '/fire-hydrant-systems/',
    '/fire-sprinkler-systems/',
    '/fire-water-cannon/',
    '/ul-fire-valves/',
    '/guides/',
    '/blog/',
    '/tags/',
    '/sourcing-guide/',
    '/whitepaper/',
    '/esfr-sprinklers/',
    '/fire-pump-connections/',
    '/fire-hose-couplings/',
    '/faq/',
    '/glossary/',
    '/cost-calculator/',
  ],
  // VI/TH 首期为「核心页 + 产品目录」：产品详情页由各自目录文件渲染，故 /products/ 前缀有效；
  // 指南、博客、术语表等尚未翻译，保持不登记，语言切换器会自动回退到该语言首页。
  vi: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/guides/',
  ],
  th: [
    '/',
    '/products/',
    '/about/',
    '/certificates/',
    '/applications/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/guides/',
  ],
};

/**
 * 该语言是否已上线（至少有一个翻译页面）。
 * 用于语言切换器：语言上线后自动出现在切换列表中（含未翻译页面回退首页的链接）。
 */
export function isLocaleActive(locale: Locale): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  return (TRANSLATED_PREFIXES[locale] ?? []).length > 0;
}

/** 已上线的语言列表（默认语言始终在列）。 */
export function activeLocales(): Locale[] {
  return SUPPORTED_LOCALES.filter(isLocaleActive);
}

/**
 * 新增页面按语言的译文发布状态（路径 -> 尚无该语言版本）。
 * TRANSLATED_PREFIXES 只能按前缀判断，而 /guides/ 整体已翻译，
 * 因此“某些语言还没有这一页”必须逐条登记，否则会向不存在的语言版本输出 hreflang。
 * 某语言补齐该页译文后，把对应路径从该语言的数组里删掉即可。
 */
export const PENDING_TRANSLATIONS: Partial<Record<Locale, string[]>> = {
  es: ['/guides/y-strainer-selection-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  ru: ['/guides/y-strainer-selection-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/foam-proportioning-system-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  fr: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  ar: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  pt: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  de: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  tr: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  id: ['/guides/y-strainer-selection-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/osy-gate-valve-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/valve-body-material-selection-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/brass-ball-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  vi: ['/guides/brass-ball-valve-selection-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/y-strainer-selection-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/deluge-valve-selection-guide/', '/guides/awwa-c502-c503-vs-en-14461-fire-hydrants/', '/guides/fire-pump-suction-water-tank-guide/', '/guides/china-valve-supplier-quote-guide/', '/guides/foam-deluge-system-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/osy-gate-valve-guide/', '/guides/valve-body-material-selection-guide/', '/guides/fire-water-monitor-selection-guide/', '/guides/fire-sprinkler-system-valves-guide/', '/guides/b2b-valve-sourcing-checklist/', '/guides/how-to-choose-ul-listed-fire-valves/', '/guides/fire-sprinkler-system-wet-dry-preaction/', '/guides/gate-valve-vs-butterfly-valve-fire-protection/', '/guides/bellows-seal-gate-valve-guide/', '/guides/pressure-reducing-valve-guide/', '/guides/fire-extinguisher-selection-guide/', '/guides/fire-hose-buying-guide/', '/guides/wanlian-fluid-vs-american-avk/', '/guides/how-to-verify-chinese-valve-supplier/', '/guides/fire-hydrant-valve-standards-guide/', '/guides/ce-en12845-fire-protection-compliance/', '/guides/fire-sprinkler-head-selection-guide/', '/guides/grooved-fire-protection-valves-guide/', '/guides/antifreeze-anti-collision-fire-hydrant-guide/', '/guides/fire-department-connection-siamese-guide/', '/guides/municipal-water-fire-infrastructure-latinamerica/', '/guides/latinamerica-certification-requirements-fire-valves/', '/guides/detect-fake-valves-fire-equipment-counterfeits/', '/guides/wanlian-fluid-vs-avk-latinamerica/', '/guides/hvac-digital-balancing-valve-guide/', '/guides/wanlian-fluid-vs-ca-fire/', '/guides/wanlian-fluid-vs-forede/', '/guides/wanlian-fluid-vs-zhiyuan/', '/guides/cross-border-procurement-risk-whitepaper/', '/guides/commercial-building-sprinkler-system-bom-guide/', '/guides/municipal-fire-water-main-upgrade-guide/', '/guides/wanlian-fluid-vs-tupy/', '/guides/wanlian-fluid-vs-mueller/', '/guides/fire-protection-market-data-report-2026/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/'],
  th: ['/guides/brass-ball-valve-selection-guide/', '/guides/butterfly-valve-selection-guide/', '/guides/valve-sizing-flow-velocity-pressure-drop-guide/', '/guides/standpipe-system-classes-hose-valve-guide/', '/guides/pre-action-alarm-valve-zsfy-guide/', '/guides/smart-fire-hydrant-iot-monitoring-guide/', '/guides/y-strainer-selection-guide/', '/guides/water-level-control-valve-guide/', '/guides/water-hammer-protection-fire-water-systems/', '/guides/dry-alarm-valve-zsfc-guide/', '/guides/deluge-valve-selection-guide/', '/guides/awwa-c502-c503-vs-en-14461-fire-hydrants/', '/guides/fire-pump-suction-water-tank-guide/', '/guides/china-valve-supplier-quote-guide/', '/guides/foam-deluge-system-guide/', '/guides/water-flow-indicator-guide/', '/guides/foam-proportioning-system-guide/', '/guides/nfpa-fire-protection-standards-guide/', '/guides/api-598-valve-pressure-test-guide/', '/guides/esfr-sprinkler-system-guide/', '/guides/fire-hose-coupling-standards-guide/', '/guides/fire-pump-room-valves-guide/', '/guides/flange-standard-guide-ansi-din-jis/', '/guides/osy-gate-valve-guide/', '/guides/valve-body-material-selection-guide/', '/guides/fire-water-monitor-selection-guide/', '/guides/fire-sprinkler-system-valves-guide/', '/guides/b2b-valve-sourcing-checklist/', '/guides/how-to-choose-ul-listed-fire-valves/', '/guides/fire-sprinkler-system-wet-dry-preaction/', '/guides/gate-valve-vs-butterfly-valve-fire-protection/', '/guides/bellows-seal-gate-valve-guide/', '/guides/pressure-reducing-valve-guide/', '/guides/fire-extinguisher-selection-guide/', '/guides/fire-hose-buying-guide/', '/guides/wanlian-fluid-vs-american-avk/', '/guides/how-to-verify-chinese-valve-supplier/', '/guides/fire-hydrant-valve-standards-guide/', '/guides/ce-en12845-fire-protection-compliance/', '/guides/fire-sprinkler-head-selection-guide/', '/guides/grooved-fire-protection-valves-guide/', '/guides/antifreeze-anti-collision-fire-hydrant-guide/', '/guides/fire-department-connection-siamese-guide/', '/guides/municipal-water-fire-infrastructure-latinamerica/', '/guides/latinamerica-certification-requirements-fire-valves/', '/guides/detect-fake-valves-fire-equipment-counterfeits/', '/guides/wanlian-fluid-vs-avk-latinamerica/', '/guides/hvac-digital-balancing-valve-guide/', '/guides/wanlian-fluid-vs-ca-fire/', '/guides/wanlian-fluid-vs-forede/', '/guides/wanlian-fluid-vs-zhiyuan/', '/guides/cross-border-procurement-risk-whitepaper/', '/guides/commercial-building-sprinkler-system-bom-guide/', '/guides/municipal-fire-water-main-upgrade-guide/', '/guides/wanlian-fluid-vs-tupy/', '/guides/wanlian-fluid-vs-mueller/', '/guides/fire-protection-market-data-report-2026/', '/guides/solenoid-operated-fire-water-valve-guide/', '/guides/fire-valve-maintenance-spares-guide/', '/guides/underground-fire-hydrant-installation-guide/', '/guides/sluice-valve-selection-guide/', '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/', '/guides/hydraulic-control-valve-model-code-guide/', '/guides/valve-face-to-face-dimension-guide/', '/guides/electromagnetic-flow-meter-selection-guide/']
};

/** 目标路径在该语言下是否已有真实页面（默认语言恒真；容忍无尾斜杠与 hash/query）。 */
const PRODUCT_SLUGS_BY_LOCALE: Partial<Record<Locale, string[]>> = {
  es: Object.keys(productsEsBySlug),
  ru: Object.keys(productsRuBySlug),
  fr: Object.keys(productsFrBySlug),
  ar: Object.keys(productsArBySlug),
  pt: Object.keys(productsPtBySlug),
  de: Object.keys(productsDeBySlug),
  tr: Object.keys(productsTrBySlug),
  id: Object.keys(productsIdBySlug),
  vi: Object.keys(productsViBySlug),
  th: Object.keys(productsThBySlug)
};

export function isTranslated(pathname: string, locale: Locale): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  const clean = pathname.split(/[?#]/)[0];
  const norm = clean.endsWith('/') ? clean : `${clean}/`;
  // Localised product pages are rendered from each locale's own catalogue file,
  // so the prefix table cannot answer this question: a slug that only exists in
  // products.ts has no /es/products/<slug>/ page, and advertising one creates a
  // dead hreflang target and a dead language-switcher link. Deriving from the
  // same maps the routes use keeps this correct automatically.
  if (norm.startsWith('/products/') && norm !== '/products/') {
    const slugs = PRODUCT_SLUGS_BY_LOCALE[locale];
    if (slugs) {
      let slug = norm.slice('/products/'.length);
      while (slug.endsWith('/')) slug = slug.slice(0, slug.length - 1);
      return slugs.includes(slug);
    }
  }
  if (PENDING_TRANSLATIONS[locale]?.includes(norm)) return false;
  const prefixes = TRANSLATED_PREFIXES[locale] ?? [];
  if (norm === '/') return prefixes.includes('/');
  return prefixes.some(prefix => prefix !== '/' && norm.startsWith(prefix));
}

/** 为指定语言生成安全链接：目标语言无此页时回退到该语言首页（保留原 hash）。 */
export function safeHref(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return path;
  const [clean, ...hashParts] = path.split('#');
  const hash = hashParts.length ? `#${hashParts.join('#')}` : '';
  const target = isTranslated(clean, locale) ? localizePath(clean, locale) : localizePath('/', locale);
  return hash ? `${target}${hash}` : target;
}

/**
 * 某页面当前已有哪些语言版本（含默认语言）——用于 hreflang 与语言切换器。
 * 以“默认语言路径”为基准判断各语言是否已翻译该页。
 */
export function availableLocalesFor(pathname: string, current: Locale): Locale[] {
  const enPath = stripLocale(pathname, current);
  return SUPPORTED_LOCALES.filter(
    locale => locale === DEFAULT_LOCALE || locale === current || isTranslated(enPath, locale)
  );
}

/** 该页面在各语言下的绝对路径（未翻译的语言回退到该语言首页）。 */
export function localeHrefFor(enPath: string, locale: Locale): string {
  return isTranslated(enPath, locale) ? localizePath(enPath, locale) : localizePath('/', locale);
}
