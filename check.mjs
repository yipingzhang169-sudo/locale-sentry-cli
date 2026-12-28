const kind = v => v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v
const tokens = s => (s.match(/\{\{[\w.-]+\}\}|\{[\w.-]+\}/g) ?? []).sort()

export function check(source, target) {
  const issues = []
  function visit(a, b, path) {
    const report = (code, expected, actual) => issues.push({path, code, expected, actual})
    if (b === undefined) return report('missing')
    if (a === undefined) return report('extra')
    if (kind(a) !== kind(b)) return report('type', kind(a), kind(b))
    if (typeof a === 'string') {
      if (a.trim() && !b.trim()) report('blank')
      const left = tokens(a), right = tokens(b)
      if (left.join() !== right.join()) report('placeholders', left, right)
    } else if (a !== null && typeof a === 'object') {
      const keys = new Set([...Object.keys(a), ...Object.keys(b)])
      for (const k of keys) {
        const part = k.replaceAll('~', '~0').replaceAll('/', '~1')
        visit(Object.hasOwn(a, k) ? a[k] : undefined,
              Object.hasOwn(b, k) ? b[k] : undefined, path + '/' + part)
      }
    }
  }
  visit(source, target, '')
  return issues
}
