const ENV_PREFIX =
  '(?:定义|引理|命题|定理|推论|Definition|Lemma|Proposition|Theorem|Corollary)';
const DECL_REGEX = new RegExp(`^${ENV_PREFIX}\\s+([0-9]+(?:\\.[0-9]+)*)`);
const REF_REGEX = new RegExp(`${ENV_PREFIX}(\\s*)([0-9]+(?:\\.[0-9]+)*)`, 'g');

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'script', 'style', 'svg', 'math']);

function extractText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (Array.isArray(node.children)) {
    return node.children.map(extractText).join('');
  }
  return '';
}

function hasClass(node, targetClass) {
  const cls = node?.properties?.className;
  if (Array.isArray(cls)) return cls.includes(targetClass);
  if (typeof cls === 'string') return cls.split(/\s+/).includes(targetClass);
  return false;
}

function makeRefId(num) {
  return `ref-${num.replace(/\./g, '-')}`;
}

function firstElementChild(node) {
  if (!node || !Array.isArray(node.children)) return null;
  for (const child of node.children) {
    if (child.type === 'element') return child;
  }
  return null;
}

export default function rehypeMathRefs() {
  return function transformer(tree) {
    const knownIds = new Set();
    const declarationStrongs = new WeakSet();

    // Pass 1: assign stable ids to theorem/definition/lemma/proposition/corollary blockquotes
    function collectDeclarations(node) {
      if (!node || !Array.isArray(node.children)) return;

      if (node.type === 'element' && node.tagName === 'blockquote') {
        const firstP = firstElementChild(node);
        if (firstP && firstP.tagName === 'p') {
          const firstStrong = firstElementChild(firstP);
          if (firstStrong && firstStrong.tagName === 'strong') {
            const text = extractText(firstStrong).trim();
            const match = text.match(DECL_REGEX);
            if (match) {
              const id = makeRefId(match[1]);
              if (!node.properties) node.properties = {};
              if (!node.properties.id) node.properties.id = id;
              knownIds.add(String(node.properties.id));
              declarationStrongs.add(firstStrong);
            }
          }
        }
      }

      for (const child of node.children) {
        if (child.type === 'element') collectDeclarations(child);
      }
    }

    collectDeclarations(tree);
    if (knownIds.size === 0) return;

    // Pass 2: link internal references matching collected ids
    function linkReferences(node) {
      if (!node || !Array.isArray(node.children)) return;

      if (node.type === 'element') {
        if (SKIP_TAGS.has(node.tagName)) return;
        if (declarationStrongs.has(node)) return;
        if (node.tagName === 'span' && hasClass(node, 'katex')) return;
      }

      const nextChildren = [];
      let changed = false;

      for (const child of node.children) {
        if (child.type === 'text' && child.value) {
          REF_REGEX.lastIndex = 0;
          let lastIndex = 0;
          let match;
          let replaced = false;

          while ((match = REF_REGEX.exec(child.value)) !== null) {
            const fullMatch = match[0];
            const num = match[2];
            const id = makeRefId(num);
            if (!knownIds.has(id)) continue;

            if (match.index > lastIndex) {
              nextChildren.push({
                type: 'text',
                value: child.value.slice(lastIndex, match.index),
              });
            }

            nextChildren.push({
              type: 'element',
              tagName: 'a',
              properties: {
                href: `#${id}`,
                className: ['math-ref'],
              },
              children: [{ type: 'text', value: fullMatch }],
            });

            lastIndex = match.index + fullMatch.length;
            replaced = true;
          }

          if (replaced) {
            if (lastIndex < child.value.length) {
              nextChildren.push({
                type: 'text',
                value: child.value.slice(lastIndex),
              });
            }
            changed = true;
          } else {
            nextChildren.push(child);
          }
        } else {
          if (child.type === 'element') {
            linkReferences(child);
          }
          nextChildren.push(child);
        }
      }

      if (changed) {
        node.children = nextChildren;
      }
    }

    linkReferences(tree);
  };
}
