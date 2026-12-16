// The caller supplies parse5.parse so each site's build controls its dependencies.
// Patch attribute source ranges to preserve the original layout and serialization.
import {familyLinkPolicy} from './family-links.mjs';

export function familyHtmlTransform(parse, sites, origin, moduleUrl) {
  const accepts = familyLinkPolicy(sites);
  return (html, pathname) => {
    const base = new URL(pathname, origin);
    const tree = parse(html, {sourceCodeLocationInfo: true});
    const changes = [];
    let hasModule = false;
    let headEnd;
    function visit(node) {
      const loc = node.sourceCodeLocation;
      if (node.tagName === 'head') headEnd = loc?.endTag?.startOffset;
      if (node.tagName === 'script') hasModule ||= node.attrs.some(a => a.name === 'src' && a.value === moduleUrl);
      if (node.tagName === 'a' && loc?.attrs?.target) {
        const attrs = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
        if (attrs.target.toLowerCase() === '_blank' && accepts(attrs.href, base)) {
          const {startOffset, endOffset} = loc.attrs.target;
          changes.push([startOffset, endOffset, '']);
        }
      }
      node.childNodes?.forEach(visit);
      if (node.content) visit(node.content);
    }
    visit(tree);
    if (moduleUrl && !hasModule && headEnd !== undefined) {
      changes.push([headEnd, headEnd, '<script type="module" src="' + moduleUrl + '"></script>']);
    }
    for (const [start, end, text] of changes.sort((a,b) => b[0]-a[0])) {
      html = html.slice(0,start) + text + html.slice(end);
    }
    return html;
  };
}

export function familyBrowserModule(sites, origin, policyUrl) {
  return 'import {familyLinkPolicy,observeFamilyLinks} from ' + JSON.stringify(policyUrl) + ';\n' +
    'const accepts = familyLinkPolicy(' + JSON.stringify(sites.map(({url}) => ({url}))) + ');\n' +
    'observeFamilyLinks(document, accepts, new URL(location.pathname,' + JSON.stringify(origin) + '));\n';
}
