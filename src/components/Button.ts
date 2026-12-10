import { escapeHtml } from '../utils/helpers.js';

export interface ButtonLinkOptions {
  href: string;
  label: string;
  labelId?: string;
  variant: 'gold' | 'outline';
  icon?: string;
  disabledPlaceholder?: boolean;
}

export function buttonLink(o: ButtonLinkOptions): string {
  const cls = o.variant === 'gold' ? 'btn btn-primary btn-gold' : 'btn btn-ghost btn-outline';
  const icon = o.icon ? ` <i data-lucide="${escapeHtml(o.icon)}" aria-hidden="true"></i>` : '';
  const langAttrs = o.labelId
    ? ` data-en="${escapeHtml(o.label)}" data-id="${escapeHtml(o.labelId)}"`
    : '';
  const disabledAttrs = o.disabledPlaceholder
    ? ' aria-disabled="true" tabindex="-1" data-disabled-placeholder="true"'
    : '';
  const disabledCls = o.disabledPlaceholder ? ' is-disabled' : '';
  return `<a class="${cls}${disabledCls}" href="${escapeHtml(o.href)}"${disabledAttrs}><span${langAttrs}>${escapeHtml(o.label)}</span>${icon}</a>`;
}
