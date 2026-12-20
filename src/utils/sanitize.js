const ALLOWED_TAGS = new Set(['STRONG', 'B', 'EM', 'I', 'BR', 'P', 'SPAN', 'U']);
const ALLOWED_ATTRS = new Set(['class']);

/**
 * Sanitizes untrusted HTML strings before rendering via dangerouslySetInnerHTML.
 * Allows only basic inline/paragraph formatting tags and strips scripts,
 * event handlers, iframes, styles, and javascript: URLs.
 */
export function sanitizeHtml(dirty) {
  if (typeof dirty !== 'string' || !dirty) return '';
  if (typeof DOMParser === 'undefined') {
    return dirty.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  const doc = new DOMParser().parseFromString(dirty, 'text/html');

  const cleanNode = (node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === 1) {
        // Element node
        if (!ALLOWED_TAGS.has(child.tagName)) {
          // Drop dangerous containers entirely; unwrap harmless unknown tags
          if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG'].includes(child.tagName)) {
            child.remove();
            continue;
          }
          const text = doc.createTextNode(child.textContent || '');
          child.replaceWith(text);
          continue;
        }
        // Strip disallowed attributes (onclick, onerror, style, href, etc.)
        for (const attr of Array.from(child.attributes)) {
          if (!ALLOWED_ATTRS.has(attr.name.toLowerCase())) {
            child.removeAttribute(attr.name);
          }
        }
        cleanNode(child);
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}
