/**
 * Build-time Rehype plugin that wraps fenced code blocks (`<pre><code>`) in an
 * Etherloom terminal header frame supporting `node=<id>`, `os="..."`, and `title="..."`
 * metadata plus a 1-click Copy button.
 */

const NODE_OS_HINTS = {
  'alpine-box': 'Alpine Linux',
  'freebsd-box': 'FreeBSD',
  'openbsd-box': 'OpenBSD',
  'debian-box': 'Debian Linux',
  'pf-gw': 'OpenBSD',
  'fw-master': 'OpenBSD',
  'fw-backup': 'OpenBSD',
  'obsd-as65002': 'OpenBSD',
  'gw-openbsd': 'OpenBSD',
  'pf-fw': 'OpenBSD',
  'pf-sensor': 'OpenBSD',
  'isp-as65001': 'OpenBSD',
  'rogue-as65066': 'OpenBSD',
  'chr-as65001': 'RouterOS v7',
  'legit-as65002': 'RouterOS v7',
  'openwrt-sw1': 'OpenWrt',
  'openwrt-rtr': 'OpenWrt',
  'sw-managed': 'OpenWrt',
  'p9-client': '9front (Plan 9)',
  'p9-gateway': '9front (Plan 9)',
  'dos-client': 'FreeDOS + mTCP',
  macos: 'macOS Host',
};

function parseMeta(meta = '') {
  const attrs = {};
  const regex = /(\w+)=(?:"([^"]*)"|'([^']*)'|([^\s]+))/g;
  let match;
  while ((match = regex.exec(meta)) !== null) {
    attrs[match[1]] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return attrs;
}

function inferOsBadge(lang, attrs) {
  if (attrs.os) return attrs.os;
  if (attrs.node) {
    const cleanNode = attrs.node.replace(/^node-/, '');
    const hint = NODE_OS_HINTS[cleanNode];
    if (hint) return `${cleanNode} • ${hint}`;
    if (cleanNode.includes('alpine') || cleanNode.startsWith('h') || cleanNode.includes('host') || cleanNode.includes('lan') || cleanNode.includes('wan') || cleanNode.includes('srv') || cleanNode.includes('client')) {
      return `${cleanNode} • Linux`;
    }
    return cleanNode;
  }
  if (lang === 'routeros') return 'MikroTik RouterOS v7';
  if (lang === 'pf') return 'OpenBSD pf.conf';
  if (lang === 'rc') return 'Plan 9 rc';
  if (lang === 'toml') return 'Etherloom TOML';
  return null;
}

export function rehypeEtherloomCode() {
  return (tree) => {
    function visit(node, parent, index) {
      if (!node || typeof node !== 'object') return;

      if (
        node.type === 'element' &&
        node.tagName === 'pre' &&
        parent &&
        typeof index === 'number' &&
        !(parent.properties && parent.properties['data-loom-code-wrapped'])
      ) {
        const codeEl = (node.children || []).find(
          (c) => c.type === 'element' && c.tagName === 'code'
        );
        const classList = [
          ...(node.properties?.className || []),
          ...(codeEl?.properties?.className || []),
        ].map(String);

        const langClass = classList.find((c) => c.startsWith('language-'));
        const rawLang =
          node.properties?.['data-language'] ||
          (langClass ? langClass.replace('language-', '') : 'cli');
        const lang = String(rawLang).toLowerCase();

        const metaString =
          codeEl?.data?.meta ||
          codeEl?.properties?.metastring ||
          node.data?.meta ||
          '';
        const attrs = parseMeta(String(metaString));
        const osBadge = inferOsBadge(lang, attrs);
        const title = attrs.title || '';

        const headerLeftChildren = [
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['loom-code-dots'], 'aria-hidden': 'true' },
            children: [
              { type: 'element', tagName: 'span', properties: {}, children: [] },
              { type: 'element', tagName: 'span', properties: {}, children: [] },
              { type: 'element', tagName: 'span', properties: {}, children: [] },
            ],
          },
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['loom-code-lang'] },
            children: [{ type: 'text', value: lang.toUpperCase() }],
          },
        ];

        if (osBadge) {
          headerLeftChildren.push({
            type: 'element',
            tagName: 'span',
            properties: { className: ['loom-code-os'] },
            children: [{ type: 'text', value: osBadge }],
          });
        }

        if (title) {
          headerLeftChildren.push({
            type: 'element',
            tagName: 'span',
            properties: { className: ['loom-code-title'] },
            children: [{ type: 'text', value: title }],
          });
        }

        const wrapper = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['loom-code-frame', 'not-prose'],
            'data-loom-code-wrapped': 'true',
          },
          children: [
            {
              type: 'element',
              tagName: 'div',
              properties: { className: ['loom-code-bar'] },
              children: [
                {
                  type: 'element',
                  tagName: 'div',
                  properties: { className: ['loom-code-bar-meta'] },
                  children: headerLeftChildren,
                },
                {
                  type: 'element',
                  tagName: 'button',
                  properties: {
                    type: 'button',
                    className: ['loom-code-copy'],
                    'data-copy-code': 'true',
                    'aria-label': 'Copy code block',
                  },
                  children: [{ type: 'text', value: 'Copy' }],
                },
              ],
            },
            node,
          ],
        };

        parent.children[index] = wrapper;
        return;
      }

      if (Array.isArray(node.children)) {
        for (let i = 0; i < node.children.length; i++) {
          visit(node.children[i], node, i);
        }
      }
    }

    visit(tree, null, null);
  };
}
