export type AgentSnippet = {
  id: 'claude' | 'codex' | 'gemini' | 'json';
  label: string;
  hint: string;
  code: string;
  block?: boolean;
};

const API_KEY_PLACEHOLDER = '<your API key>';
const BEARER_PLACEHOLDER = `Bearer ${API_KEY_PLACEHOLDER}`;

const tomlBareKey = (name: string) => (/^[A-Za-z0-9_-]+$/.test(name) ? name : JSON.stringify(name));

/**
 * Ready-to-copy MCP setup snippets for the clients supported by ContentSkills.
 * Formats match the repository's own checked-in configs (.mcp.json, .codex/config.toml, .gemini/settings.json).
 */
export function agentSnippets({
  mcpUrl,
  connectionName,
  remote,
  local,
}: {
  mcpUrl: string;
  connectionName: string | null;
  remote: boolean;
  local: boolean;
}): AgentSnippet[] {
  const name = connectionName ?? 'contentskills';
  const claudeCommand = remote
    ? `claude mcp add --transport http ${name} ${mcpUrl} --header "Authorization: ${BEARER_PLACEHOLDER}"`
    : `claude mcp add --transport http ${name} ${mcpUrl}`;

  const codexLines = [
    `[mcp_servers.${tomlBareKey(name)}]`,
    `url = ${JSON.stringify(mcpUrl)}`,
    ...(remote ? [`http_headers = { Authorization = ${JSON.stringify(BEARER_PLACEHOLDER)} }`] : []),
  ];

  const geminiEntry = {
    httpUrl: mcpUrl,
    ...(remote ? { headers: { Authorization: BEARER_PLACEHOLDER } } : {}),
  };

  const jsonEntry = {
    url: mcpUrl,
    ...(remote ? { headers: { Authorization: BEARER_PLACEHOLDER } } : {}),
  };

  return [
    {
      id: 'claude',
      label: 'Claude Code',
      hint: local && !remote
        ? 'In Claude Code, open the ContentSkills folder and approve the server it offers: the folder carries the connection (.mcp.json). Anywhere else:'
        : 'Run this command in your terminal:',
      code: claudeCommand,
    },
    {
      id: 'codex',
      label: 'Codex',
      hint: local && !remote
        ? 'Open the ContentSkills folder (.codex/config.toml is included), or add this to ~/.codex/config.toml:'
        : remote
          ? 'Add this to your user-level ~/.codex/config.toml (never commit API keys to a repository):'
          : 'Add this to ~/.codex/config.toml:',
      code: codexLines.join('\n'),
      block: true,
    },
    {
      id: 'gemini',
      label: 'Gemini CLI',
      hint: local && !remote
        ? 'Open the ContentSkills folder (.gemini/settings.json is included), or add this to ~/.gemini/settings.json:'
        : remote
          ? 'Add this to your user-level ~/.gemini/settings.json (never commit API keys to a repository):'
          : 'Add this to ~/.gemini/settings.json:',
      code: JSON.stringify({ mcpServers: { [name]: geminiEntry } }, null, 2),
      block: true,
    },
    {
      id: 'json',
      label: 'Cursor / Antigravity / other',
      hint: remote
        ? 'Add this to a user-level MCP config (such as ~/.cursor/mcp.json or ~/.gemini/config/mcp_config.json). Do not put API keys in a tracked repo file like .cursor/mcp.json:'
        : 'Add this entry to your MCP client config (for example mcp_config.json or .cursor/mcp.json):',
      code: JSON.stringify({ mcpServers: { [name]: jsonEntry } }, null, 2),
      block: true,
    },
  ];
}
