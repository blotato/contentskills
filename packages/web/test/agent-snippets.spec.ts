import { describe, expect, it } from 'vitest';
import { agentSnippets } from '../src/app/(app)/settings/agent-snippets';

describe('agentSnippets', () => {
  it('builds local snippets without an API key header and defaults to contentskills', () => {
    const snippets = agentSnippets({
      mcpUrl: 'http://localhost:4100/mcp',
      connectionName: null,
      remote: false,
      local: true,
    });
    expect(snippets.map((s) => s.id)).toEqual(['claude', 'codex', 'gemini', 'json']);

    const byId = Object.fromEntries(snippets.map((s) => [s.id, s]));
    expect(byId.claude.code).toBe('claude mcp add --transport http contentskills http://localhost:4100/mcp');
    expect(byId.claude.hint).toContain('.mcp.json');
    expect(byId.codex.code).toBe('[mcp_servers.contentskills]\nurl = "http://localhost:4100/mcp"');
    expect(JSON.parse(byId.gemini.code)).toEqual({
      mcpServers: { contentskills: { httpUrl: 'http://localhost:4100/mcp' } },
    });
    expect(JSON.parse(byId.json.code)).toEqual({
      mcpServers: { contentskills: { url: 'http://localhost:4100/mcp' } },
    });
    for (const s of snippets) {
      expect(s.code).not.toContain('Authorization');
    }
  });

  it('includes Authorization Bearer placeholder in every snippet for remote access', () => {
    const snippets = agentSnippets({
      mcpUrl: 'https://mcp.example.com/mcp',
      connectionName: 'videos-example',
      remote: true,
      local: false,
    });
    const byId = Object.fromEntries(snippets.map((s) => [s.id, s]));
    expect(byId.claude.code).toBe(
      'claude mcp add --transport http videos-example https://mcp.example.com/mcp --header "Authorization: Bearer <your API key>"',
    );
    expect(byId.codex.code).toContain('[mcp_servers.videos-example]');
    expect(byId.codex.code).toContain('http_headers = { Authorization = "Bearer <your API key>" }');
    expect(JSON.parse(byId.gemini.code)).toEqual({
      mcpServers: {
        'videos-example': {
          httpUrl: 'https://mcp.example.com/mcp',
          headers: { Authorization: 'Bearer <your API key>' },
        },
      },
    });
    expect(JSON.parse(byId.json.code)).toEqual({
      mcpServers: {
        'videos-example': {
          url: 'https://mcp.example.com/mcp',
          headers: { Authorization: 'Bearer <your API key>' },
        },
      },
    });
    expect(byId.json.hint).toContain('~/.cursor/mcp.json');
    expect(byId.json.hint).toContain('~/.gemini/config/mcp_config.json');
    expect(byId.json.hint).toContain('Do not put API keys');
    expect(byId.codex.hint).toContain('never commit API keys');
    expect(byId.gemini.hint).toContain('never commit API keys');
  });

  it('quotes TOML keys and escapes JSON strings when connectionName has punctuation', () => {
    const snippets = agentSnippets({
      mcpUrl: 'http://localhost:4100/mcp',
      connectionName: 'team.video',
      remote: false,
      local: false,
    });
    const byId = Object.fromEntries(snippets.map((s) => [s.id, s]));
    expect(byId.codex.code).toContain('[mcp_servers."team.video"]');
    expect(JSON.parse(byId.gemini.code).mcpServers['team.video']).toBeDefined();
    expect(JSON.parse(byId.json.code).mcpServers['team.video']).toBeDefined();
  });
});
