import React from 'react';
import { Check } from 'lucide-react';
import { mediaUrl, type LexicalContent as Content, type LexicalNode } from '../lib/cms';

/**
 * Renders Payload Lexical JSON in the Faguans article style.
 * Link fields: Payload's LinkFeature writes `url` / `doc` / `newTab` / `linkType`
 * (not `href`) — internal links resolve to /blog/<slug>.
 */
type N = LexicalNode & Record<string, any>;

function resolveHref(fields: any = {}): { href: string; newTab: boolean } {
  const newTab = Boolean(fields.newTab ?? fields.openInNewTab);
  if (fields.linkType === 'internal' && fields.doc) {
    const v = fields.doc.value ?? fields.doc;
    const slug = typeof v === 'object' ? v.slug : undefined;
    const coll = fields.doc.relationTo;
    if (slug) return { href: coll === 'pages' ? `/${slug}` : `/blog/${slug}`, newTab };
  }
  return { href: fields.url || '#', newTab };
}

function textNode(n: N, key: React.Key) {
  let el: React.ReactNode = n.text as string;
  const f = (n.format as number) || 0;
  if (f & 16) el = <code className="px-1.5 py-0.5 bg-[#E6E6E4] text-[0.9em]">{el}</code>;
  if (f & 1) el = <strong className="font-semibold">{el}</strong>;
  if (f & 2) el = <em>{el}</em>;
  if (f & 4) el = <u>{el}</u>;
  if (f & 8) el = <s>{el}</s>;
  return <React.Fragment key={key}>{el}</React.Fragment>;
}

function inline(children: N[] = []): React.ReactNode[] {
  return children.map((c, i) => {
    if (c.type === 'text') return textNode(c, i);
    if (c.type === 'linebreak') return <br key={i} />;
    if (c.type === 'link' || c.type === 'autolink') {
      const { href, newTab } = resolveHref(c.fields);
      const external = href.startsWith('http');
      return (
        <a
          key={i}
          href={href}
          target={newTab || external ? '_blank' : undefined}
          rel={newTab || external ? 'noopener noreferrer' : undefined}
          className="underline decoration-[#1C1C1E]/30 underline-offset-4 hover:decoration-[#1C1C1E]"
        >
          {inline(c.children as N[])}
        </a>
      );
    }
    return <React.Fragment key={i}>{inline(c.children as N[])}</React.Fragment>;
  });
}

function cellContent(c: any): React.ReactNode {
  if (Array.isArray(c?.content)) return blocks(c.content);
  if (c?.content?.root) return blocks(c.content.root.children);
  return c?.content ?? c?.text ?? '';
}

function block(n: N, key: React.Key): React.ReactNode {
  switch (n.type) {
    case 'paragraph':
      return n.children?.length ? <p key={key}>{inline(n.children as N[])}</p> : null;
    case 'heading': {
      const Tag = (['h2', 'h3', 'h4'].includes(n.tag) ? n.tag : 'h2') as 'h2' | 'h3' | 'h4';
      const size = Tag === 'h2' ? 'text-2xl sm:text-[28px]' : Tag === 'h3' ? 'text-xl sm:text-2xl' : 'text-lg';
      return (
        <Tag key={key} className={`!mt-10 font-display font-semibold tracking-[-0.02em] leading-snug ${size}`}>
          {inline(n.children as N[])}
        </Tag>
      );
    }
    case 'list': {
      const ordered = n.listType === 'number';
      const check = n.listType === 'check';
      const Tag = ordered ? 'ol' : 'ul';
      return (
        <Tag key={key} className={`space-y-2.5 ${ordered ? 'list-decimal pl-6' : check ? '' : 'list-disc pl-6'}`}>
          {(n.children as N[]).map((li, i) => {
            const nested = (li.children as N[] | undefined)?.filter((c) => c.type === 'list') ?? [];
            const own = (li.children as N[] | undefined)?.filter((c) => c.type !== 'list') ?? [];
            return (
              <li key={i} className={check ? 'flex items-start gap-3 list-none' : ''}>
                {check && <Check className="w-4 h-4 mt-1.5 shrink-0" />}
                <span>
                  {inline(own)}
                  {nested.map((l, j) => block(l, j))}
                </span>
              </li>
            );
          })}
        </Tag>
      );
    }
    case 'quote':
      return (
        <blockquote key={key} className="border-l-2 border-[#1C1C1E] pl-5 font-display text-xl sm:text-2xl leading-snug">
          {inline(n.children as N[])}
        </blockquote>
      );
    case 'horizontalrule':
      return <hr key={key} className="!my-10 border-[#1C1C1E]/15" />;
    case 'upload': {
      const v = (n.value ?? {}) as any;
      const src = mediaUrl(v.url);
      if (!src) return null;
      const alt = n.fields?.alt ?? v.alt ?? '';
      return (
        <figure key={key} className="!my-10">
          <img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
          {n.fields?.caption && <figcaption className="mt-2 text-sm text-[#525252]">{n.fields.caption}</figcaption>}
        </figure>
      );
    }
    case 'table':
      return (
        <div key={key} className="!my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {(n.children as N[]).map((row, r) => (
                <tr key={r} className="border-b border-[#1C1C1E]/10">
                  {(row.children as N[]).map((cell, c) => {
                    const Cell = cell.headerState ? 'th' : 'td';
                    return (
                      <Cell key={c} colSpan={cell.colSpan || undefined} rowSpan={cell.rowSpan || undefined} className={`p-3 text-left align-top ${cell.headerState ? 'font-semibold bg-[#E6E6E4]' : ''}`}>
                        {blocks(cell.children as N[])}
                      </Cell>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'block':
      return customBlock(n.fields ?? {}, key);
    default:
      return n.children ? <div key={key}>{blocks(n.children as N[])}</div> : null;
  }
}

function customBlock(f: any, key: React.Key): React.ReactNode {
  switch (f.blockType) {
    case 'banner':
      return (
        <div key={key} className="card-dark p-6">
          <p className="font-medium">{f.message}</p>
          {Array.isArray(f.content) && <div className="mt-3 space-y-3">{blocks(f.content)}</div>}
        </div>
      );
    case 'callToAction':
      return (
        <a key={key} href={f.link} target={f.openInNewTab ? '_blank' : undefined} rel={f.openInNewTab ? 'noopener noreferrer' : undefined} className="griho-btn-dark inline-flex px-6 py-3.5 text-sm font-medium">
          {f.text}
        </a>
      );
    case 'contentSection':
      return (
        <section key={key} className={f.style === 'highlighted' ? 'card-dark p-6 sm:p-8 space-y-4' : 'space-y-4'}>
          {f.title && <h3 className="font-display text-xl font-semibold">{f.title}</h3>}
          {blocks(f.content)}
        </section>
      );
    case 'tableSection':
      return (
        <div key={key} className="!my-8 overflow-x-auto">
          {f.title && <p className="mb-3 font-display text-lg font-semibold">{f.title}</p>}
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>{(f.columns ?? []).map((c: any, i: number) => <th key={i} className="p-3 text-left font-semibold bg-[#E6E6E4]">{c.header}</th>)}</tr>
            </thead>
            <tbody>
              {(f.rows ?? []).map((r: any, i: number) => (
                <tr key={i} className="border-b border-[#1C1C1E]/10">
                  {(r.cells ?? []).map((c: any, j: number) => <td key={j} className="p-3 align-top">{cellContent(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'accordionSection':
      return (
        <div key={key} className="space-y-2">
          {f.title && <h3 className="font-display text-xl font-semibold">{f.title}</h3>}
          {(f.items ?? []).map((it: any, i: number) => (
            <details key={i} className="card-dark p-5">
              <summary className="cursor-pointer font-medium">{it.title ?? it.question}</summary>
              <div className="mt-3 space-y-3">{Array.isArray(it.content) ? blocks(it.content) : it.content?.root ? blocks(it.content.root.children) : it.answer}</div>
            </details>
          ))}
        </div>
      );
    default:
      return null;
  }
}

function blocks(nodes: N[] = []): React.ReactNode[] {
  return nodes.map((n, i) => block(n, i));
}

export function LexicalContent({ content }: { content?: Content }) {
  if (!content?.root?.children) return null;
  return <>{blocks(content.root.children as N[])}</>;
}
