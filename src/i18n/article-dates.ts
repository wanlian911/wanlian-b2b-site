// 指南页正文日期前缀文案。单独成文而非塞进 ui.ts：
// 1) Record<Locale, ...> 已强制 11 种语言齐全，少一个直接编译失败；
// 2) scripts/check-locale-language.mjs 只扫 src/pages 与 src/utils，此处不受语种门禁牵连。
import type { Locale } from './locales';

export interface ArticleDateLabels {
  published: string;
  updated: string;
}

export const articleDateLabels: Record<Locale, ArticleDateLabels> = {
  en: { published: 'Published', updated: 'Updated' },
  es: { published: 'Publicado', updated: 'Actualizado' },
  ru: { published: 'Опубликовано', updated: 'Обновлено' },
  fr: { published: 'Publié', updated: 'Mis à jour' },
  ar: { published: 'نُشر', updated: 'حُدِّث' },
  pt: { published: 'Publicado', updated: 'Atualizado' },
  de: { published: 'Veröffentlicht', updated: 'Aktualisiert' },
  tr: { published: 'Yayınlandı', updated: 'Güncellendi' },
  id: { published: 'Diterbitkan', updated: 'Diperbarui' },
  vi: { published: 'Ngày đăng', updated: 'Cập nhật' },
  th: { published: 'เผยแพร่', updated: 'อัปเดต' },
};
