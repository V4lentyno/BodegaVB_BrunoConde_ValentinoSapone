const fs = require('fs');
const content = fs.readFileSync('swagger_init.js', 'utf8');
// Extract the swaggerDoc JSON object
const match = content.match(/"swaggerDoc": (\{[\s\S]*\}),\n  "customOptions"/);
if (match && match[1]) {
  const spec = JSON.parse(match[1]);
  let output = '# API Endpoints\n\n';
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, details] of Object.entries(methods)) {
      output += `## ${method.toUpperCase()} ${path}\n`;
      output += `**Summary**: ${details.summary || ''}\n`;
      if (details.parameters) {
        output += `**Parameters**:\n` + details.parameters.map(p => `- ${p.name} (${p.in}): ${p.schema?.type}`).join('\n') + '\n';
      }
      if (details.requestBody) {
        output += `**Body**: Has body\n`;
      }
      output += '\n';
    }
  }
  fs.writeFileSync('api_endpoints.md', output);
  console.log('Parsed successfully to api_endpoints.md');
} else {
  console.log('Failed to extract swaggerDoc');
}
