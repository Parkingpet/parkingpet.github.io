import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_SMOOTH, KineticText, SPRING_SPIN } from '../motion/MotionSystem';

const mcpServers = [
  {
    name: "Microsoft Learn MCP",
    description: "Search official Microsoft documentation and retrieve verified code samples.",
    category: "Documentation",
    url: "https://github.com/MicrosoftDocs/mcp",
    status: "Verified"
  },
  {
    name: "Playwright MCP",
    description: "Inspect live browser pages, accessibility trees, and automate web testing.",
    category: "Browser Testing",
    url: "https://github.com/microsoft/playwright-mcp",
    status: "Verified"
  },
  {
    name: "GitHub MCP Server",
    description: "Manage GitHub repositories, issues, pull requests, and workflows.",
    category: "Version Control",
    url: "https://github.com/github/github-mcp-server",
    status: "Verified"
  },
  {
    name: "MCP Git Reference Server",
    description: "Inspect local Git repository history, diffs, branches, and commits.",
    category: "Version Control",
    url: "https://github.com/modelcontextprotocol/servers/tree/main/src/git",
    status: "Verified"
  },
  {
    name: "AWS Labs MCP Servers",
    description: "Official AWS MCP suite for AWS documentation, CDK, ECS, EKS, and cloud ops.",
    command: "uvx awslabs.aws-documentation-mcp-server@latest",
    url: "https://github.com/awslabs/mcp",
    category: "Cloud Services",
    status: "Verified"
  },
  {
    name: "Docker MCP Gateway",
    description: "Official Docker gateway and catalog for running containerized MCP servers securely.",
    url: "https://github.com/docker/mcp-gateway",
    category: "Containerization",
    status: "Verified"
  },
  {
    name: "Kubernetes MCP Server",
    description: "Inspect pods, deployments, logs, and manage Kubernetes/OpenShift clusters.",
    url: "https://github.com/containers/kubernetes-mcp-server",
    category: "Orchestration",
    status: "Verified"
  },
  {
    name: "HashiCorp Terraform MCP",
    description: "Official HashiCorp MCP server for Terraform Registry providers, modules, and IaC.",
    url: "https://github.com/hashicorp/terraform-mcp-server",
    category: "Infrastructure",
    status: "Verified"
  },
  {
    name: "Cloudflare MCP Server",
    description: "Manage Cloudflare Workers, KV, R2, D1, DNS, and edge observability.",
    url: "https://github.com/cloudflare/mcp-server-cloudflare",
    category: "Edge & Cloud",
    status: "Verified"
  },
  {
    name: "Context7 MCP (Upstash)",
    description: "Fetch up-to-date, version-specific documentation and code examples for libraries.",
    url: "https://github.com/upstash/context7",
    category: "Documentation",
    status: "Verified"
  },
  {
    name: "Prometheus MCP Server",
    description: "Query PromQL metrics, inspect alert rules, and analyze observability targets.",
    url: "https://github.com/pab1it0/prometheus-mcp-server",
    category: "Monitoring",
    status: "Verified"
  },
  {
    name: "PostgreSQL MCP (CrystalDBA)",
    description: "Schema inspection, safe SQL execution, index tuning, and database health checks.",
    url: "https://github.com/crystaldba/postgres-mcp",
    category: "Database",
    status: "Verified"
  }
];

export default function MCPServers() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.headerContainer}>
        <div style={styles.titleSection}>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              ...styles.toggleButton,
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)'
            }}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse MCP Servers' : 'Expand MCP Servers'}
          >
            ▼
          </button>
          <div style={styles.titleWrap}>
            <KineticText text="MCP Servers" as="h2" mode="decode" style={styles.title} />
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="mcp-content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EASE_SMOOTH }}
            style={{ overflow: 'hidden' }}
          >
            <p style={styles.description}>
              Model Context Protocol servers for enhanced DevOps automation and infrastructure management
            </p>
            
            <div style={styles.serversGrid}>
              {mcpServers.map((server, index) => (
                <motion.div
                  key={server.name}
                  className="motion-card orbit-card"
                  style={styles.serverCard}
                  initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90, y: 10 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0 }}
                  transition={{ ...SPRING_SPIN, delay: index * 0.03 }}
                  whileHover={{ y: -3, rotateY: 6 }}
                >
                  <div style={styles.serverHeader}>
                    <div style={styles.serverName}>{server.name}</div>
                    <div style={styles.serverStatus}>
                      <span style={styles.statusDot} aria-hidden="true"></span>
                      {server.url ? "Publisher guide" : server.status}
                    </div>
                  </div>
                  
                  <div style={styles.serverCategory}><span style={styles.categoryBadge}>{server.category}</span></div>
                  <div style={styles.serverDescription}>{server.description}</div>
                  
                  {server.command && (
                    <div style={styles.commandSection}>
                      <div style={styles.commandLabel}><span style={styles.cmdBadge}>CMD</span> Install / Run:</div>
                      <div style={styles.commandText}>{server.command}</div>
                    </div>
                  )}
                  {server.url && (
                    <a href={server.url} target="_blank" rel="noopener noreferrer" style={styles.link}>
                      Official Repository →
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
            
            <div style={styles.footer}>
              <div style={styles.footerText}>
                <a style={styles.link} href="https://github.com/Parkingpet/parkingpet.github.io#mcp-servers--agent-skills" target="_blank" rel="noopener noreferrer">Docker MCP Lab</a> · <a style={styles.link} href="https://github.com/vercel-labs/ui" target="_blank" rel="noopener noreferrer">Vercel ui-sdk</a> · <a style={styles.link} href="https://github.com/vercel-labs/agent-skills" target="_blank" rel="noopener noreferrer">Vercel Agent Skills</a> · <a style={styles.link} href="https://github.com/remotion-dev/skills" target="_blank" rel="noopener noreferrer">Remotion Skills</a> · <a style={styles.link} href="https://github.com/openai/skills" target="_blank" rel="noopener noreferrer">OpenAI Skills</a> · <a style={styles.link} href="https://github.com/anthropics/skills" target="_blank" rel="noopener noreferrer">Anthropic Skills</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    background: 'rgba(9, 13, 22, 0.92)',
    border: '1px solid rgba(229, 185, 98, 0.08)',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '12px'
  },
  headerContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px'
  },
  titleSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  titleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  toggleButton: {
    background: 'none',
    border: 'none',
    color: '#e5b962',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px 8px',
    transition: 'transform 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1
  },
  badge: {
    display: 'inline-block',
    background: '#00121a',
    color: '#f6d38b',
    border: '1px solid rgba(56,189,248,0.14)',
    padding: '6px 8px',
    fontFamily: 'monospace',
    fontSize: '12px',
    borderRadius: '6px'
  },
  title: {
    color: '#e5b962',
    margin: '0',
    fontSize: '18px',
    fontWeight: 700,
    fontFamily: 'monospace'
  },
  description: {
    color: '#94a3b8',
    fontSize: '14px',
    marginBottom: '16px',
    lineHeight: 1.5
  },
  serversGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
    marginBottom: '16px'
  },
  serverCard: {
    background: 'rgba(2,6,23,0.65)',
    border: '1px solid rgba(229, 185, 98, 0.06)',
    borderRadius: '8px',
    padding: '14px',
    transition: 'color 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
    cursor: 'default',
    position: 'relative',
    overflow: 'hidden'
  },
  serverHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '6px'
  },
  serverName: {
    color: '#e5b962',
    fontSize: '16px',
    fontWeight: 700,
    letterSpacing: '-0.01em'
  },
  serverStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#10b981',
    fontSize: '12px',
    fontWeight: 600
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#10b981',
    boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)'
  },
  serverCategory: {
    marginBottom: '8px'
  },
  categoryBadge: {
    display: 'inline-block',
    background: '#00121a',
    color: '#ffd580',
    border: '1px solid rgba(245,158,11,0.06)',
    padding: '4px 8px',
    fontFamily: 'monospace',
    fontSize: '12px',
    borderRadius: '6px'
  },
  serverDescription: {
    color: '#e2e8f0',
    fontSize: '13px',
    lineHeight: 1.4,
    marginBottom: '12px'
  },
  commandSection: {
    background: 'rgba(0, 0, 0, 0.35)',
    border: '1px solid rgba(229, 185, 98, 0.06)',
    borderRadius: '6px',
    padding: '10px'
  },
  commandLabel: {
    color: '#93a0b8',
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '6px',
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  },
  cmdBadge: {
    display: 'inline-block',
    background: '#00121a',
    color: '#cfeffd',
    fontFamily: 'monospace',
    padding: '3px 6px',
    borderRadius: '4px',
    fontSize: '11px',
    border: '1px solid rgba(56,189,248,0.06)'
  },
  commandText: {
    color: '#e5b962',
    fontSize: '13px',
    fontFamily: 'monospace',
    wordBreak: 'break-all'
  },
  footer: {
    borderTop: '1px solid rgba(229, 185, 98, 0.06)',
    paddingTop: '12px',
    marginTop: '12px'
  },
  footerText: {
    color: '#94a3b8',
    fontSize: '13px',
    lineHeight: 1.5
  },
  code: {
    background: 'rgba(229, 185, 98, 0.06)',
    color: '#e5b962',
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '13px',
    fontFamily: 'monospace'
  },
  link: {
    color: '#e5b962',
    textDecoration: 'none'
  }
};
