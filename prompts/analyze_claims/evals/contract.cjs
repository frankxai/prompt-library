const headings = [
  'FACTUAL CLAIMS',
  'OPINION CLAIMS',
  'PREDICTION CLAIMS',
  'RHETORICAL DEVICES',
];

module.exports = (output, { vars: { input } }) => {
  if (typeof output !== 'string' || !output.startsWith('## FACTUAL CLAIMS\n')) return false;
  const sections = [...output.matchAll(/^## (.+)\r?$/gm)];
  if (sections.length !== headings.length || sections.some((section, i) => section[1] !== headings[i])) {
    return false;
  }

  let previousScore = 11;
  return sections.every((heading, index) => {
    const body = output.slice(heading.index + heading[0].length, sections[index + 1]?.index).trim();
    if (!body) return false;
    if (body === 'None identified.') return true;
    return body.split('\n').filter((line) => line.trim()).every((line) => {
      const entry = line.match(/^\d+\. \*\*["“](.+?)["”]\*\* — (.+)$/);
      if (!entry || !input.includes(entry[1])) return false;
      if (index !== 0) return true;
      const fields = entry[2].match(/^Testability: (10|[1-9])\/10\. Check: (.+)\. In-text evidence: (.+)\.$/);
      if (!fields || Number(fields[1]) > previousScore) return false;
      previousScore = Number(fields[1]);
      return true;
    });
  });
};
