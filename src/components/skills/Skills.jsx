import React, { useMemo, useState } from 'react';
import { resumeData } from '../../resumeData';
import { KineticText } from '../motion/MotionSystem';

const SKILL_GROUPS = [
  {
    id: 'core-infra',
    label: 'Cloud & Core Infra',
    subtitle: 'Foundational cloud, containers, IaC, and operating systems',
    categories: ['Cloud & Virtualization', 'DevOps, Containers & IaC', 'Operating Systems'],
    theme: {
      cardBg: 'linear-gradient(160deg, rgba(6, 22, 14, 0.94), rgba(10, 34, 22, 0.88))',
      border: 'rgba(34, 197, 94, 0.32)',
      title: '#4ade80',
      badgeBg: 'rgba(20, 83, 45, 0.55)',
      badgeText: '#86efac',
      chipBg: 'rgba(12, 42, 26, 0.82)',
      chipBorder: 'rgba(34, 197, 94, 0.34)',
      chipText: '#dcfce7'
    }
  },
  {
    id: 'ml-rd',
    label: 'ML, Code & R&D',
    subtitle: 'Edge TPU inference, local models, scripting, and applied technology research',
    categories: ['ML, Edge TPU & Local Models', 'Research & Development', 'Scripting & Programming'],
    theme: {
      cardBg: 'linear-gradient(160deg, rgba(12, 38, 24, 0.92), rgba(19, 58, 36, 0.84))',
      border: 'rgba(134, 239, 172, 0.44)',
      title: '#a7f3d0',
      badgeBg: 'rgba(34, 197, 94, 0.28)',
      badgeText: '#ecfdf5',
      chipBg: 'rgba(22, 78, 47, 0.72)',
      chipBorder: 'rgba(134, 239, 172, 0.45)',
      chipText: '#f0fdf4'
    }
  },
  {
    id: 'enterprise-sec',
    label: 'Enterprise, Net & Security',
    subtitle: 'Directory services, MSP automation, networking, telecom, and hardening',
    categories: ['Enterprise Messaging, MSP & Identity', 'Networking & Telecom', 'Security & Reliability'],
    theme: {
      cardBg: 'linear-gradient(160deg, rgba(4, 16, 11, 0.96), rgba(8, 28, 19, 0.9))',
      border: 'rgba(22, 163, 74, 0.3)',
      title: '#34d399',
      badgeBg: 'rgba(6, 78, 59, 0.55)',
      badgeText: '#6ee7b7',
      chipBg: 'rgba(7, 29, 20, 0.88)',
      chipBorder: 'rgba(22, 163, 74, 0.35)',
      chipText: '#d1fae5'
    }
  },
  {
    id: 'data-vfx-tools',
    label: 'Data, VFX & Tooling',
    subtitle: 'Databases, observability, studio VFX pipelines, and developer platforms',
    categories: ['Databases & Observability', 'VFX, Broadcast & Studio Pipelines', 'Platforms & Developer Tooling'],
    theme: {
      cardBg: 'linear-gradient(160deg, rgba(8, 28, 20, 0.92), rgba(14, 44, 31, 0.86))',
      border: 'rgba(74, 222, 128, 0.34)',
      title: '#6ee7b7',
      badgeBg: 'rgba(16, 100, 68, 0.42)',
      badgeText: '#bbf7d0',
      chipBg: 'rgba(11, 46, 32, 0.78)',
      chipBorder: 'rgba(74, 222, 128, 0.34)',
      chipText: '#e6fff3'
    }
  }
];

function splitSkillTokens(raw) {
  const tokens = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (ch === '(') depth += 1;
    else if (ch === ')' && depth > 0) depth -= 1;

    if (ch === ',' && depth === 0) {
      const trimmed = current.trim();
      if (trimmed) tokens.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }

  const tail = current.trim();
  if (tail) tokens.push(tail);
  return tokens;
}

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('all');

  const organizedGroups = useMemo(() => {
    const mapped = new Set();
    const groups = SKILL_GROUPS.map((group) => {
      const items = group.categories
        .filter((cat) => Object.prototype.hasOwnProperty.call(resumeData.skills, cat))
        .map((cat) => {
          mapped.add(cat);
          return {
            category: cat,
            tokens: splitSkillTokens(resumeData.skills[cat])
          };
        });
      return { ...group, items };
    }).filter((g) => g.items.length > 0);

    const unmapped = Object.entries(resumeData.skills)
      .filter(([cat]) => !mapped.has(cat))
      .map(([category, list]) => ({
        category,
        tokens: splitSkillTokens(list)
      }));

    if (unmapped.length > 0) {
      groups.push({
        id: 'other',
        label: 'Additional Capabilities',
        subtitle: 'Specialized technologies and platforms',
        theme: SKILL_GROUPS[0].theme,
        items: unmapped
      });
    }

    return groups;
  }, []);

  const visibleGroups = activeGroup === 'all'
    ? organizedGroups
    : organizedGroups.filter((g) => g.id === activeGroup);

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <KineticText text="Technical Skills" as="h2" mode="decode" style={styles.title} />
        <div role="tablist" aria-label="Filter skill domains" style={styles.filterBar}>
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'all'}
            onClick={() => setActiveGroup('all')}
            style={{
              ...styles.filterBtn,
              ...(activeGroup === 'all' ? styles.filterBtnActive : {})
            }}
          >
            All Domains
          </button>
          {organizedGroups.map((group) => {
            const isSelected = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGroup(group.id)}
                style={{
                  ...styles.filterBtn,
                  borderColor: isSelected ? 'rgba(239, 68, 68, 0.85)' : group.theme.border,
                  color: isSelected ? '#ffffff' : group.theme.title,
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(22, 101, 52, 0.55), rgba(220, 38, 38, 0.3))'
                    : group.theme.badgeBg
                }}
              >
                {group.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.groupsStack}>
        {visibleGroups.map((group) => (
          <section key={group.id} style={styles.groupBlock}>
            <div style={styles.groupHeader}>
              <span
                style={{
                  ...styles.groupPill,
                  background: group.theme.badgeBg,
                  color: group.theme.badgeText,
                  borderColor: group.theme.border
                }}
              >
                {group.label}
              </span>
              <span style={styles.groupSubtitle}>{group.subtitle}</span>
            </div>

            <div style={styles.grid}>
              {group.items.map(({ category, tokens }, index) => (
                <div
                  key={category}
                  className="motion-card"
                  style={{
                    ...styles.skillCategory,
                    background: group.theme.cardBg,
                    borderColor: group.theme.border
                  }}
                >
                  <KineticText
                    text={category}
                    as="h3"
                    mode="decode"
                    delay={index * 0.03}
                    style={{ ...styles.categoryTitle, color: group.theme.title }}
                  />
                  <div style={styles.chipsWrap}>
                    {tokens.map((token) => (
                      <span
                        key={token}
                        style={{
                          ...styles.chip,
                          background: group.theme.chipBg,
                          borderColor: group.theme.chipBorder,
                          color: group.theme.chipText
                        }}
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '2px 0'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '12px'
  },
  title: {
    color: '#86efac',
    margin: 0,
    fontSize: '18px',
    fontWeight: 600,
    letterSpacing: '-0.01em'
  },
  filterBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  filterBtn: {
    padding: '4px 10px',
    borderRadius: '999px',
    border: '1px solid rgba(74, 222, 128, 0.3)',
    background: 'rgba(7, 22, 14, 0.85)',
    color: '#bbf7d0',
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease'
  },
  filterBtnActive: {
    color: '#ffffff',
    borderColor: 'rgba(239, 68, 68, 0.85)',
    background: 'linear-gradient(135deg, rgba(22, 101, 52, 0.55), rgba(220, 38, 38, 0.3))'
  },
  groupsStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  groupBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  groupHeader: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    paddingBottom: '4px',
    borderBottom: '1px solid rgba(239, 68, 68, 0.28)'
  },
  groupPill: {
    display: 'inline-block',
    padding: '2px 9px',
    borderRadius: '999px',
    border: '1px solid rgba(74, 222, 128, 0.35)',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.04em',
    textTransform: 'uppercase'
  },
  groupSubtitle: {
    color: '#86a896',
    fontSize: '12px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '10px'
  },
  skillCategory: {
    padding: '12px 14px'
  },
  categoryTitle: {
    margin: '0 0 8px 0',
    fontSize: '14.5px',
    fontWeight: 600
  },
  chipsWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  chip: {
    display: 'inline-block',
    padding: '3px 8px',
    borderRadius: '6px',
    border: '1px solid rgba(74, 222, 128, 0.28)',
    fontSize: '12px',
    lineHeight: 1.35
  }
};
