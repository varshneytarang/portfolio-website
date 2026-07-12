/**
 * SkillsPage.jsx  — Route: /skills
 */

import { PageShell } from '../../components/Layout/PageShell.jsx';
import { StaggerList } from '../../components/Animations/StaggerList.jsx';
import { SkillBar } from '../../components/UI/SkillBar.jsx';
import { Icon } from '../../utils/icons.jsx';
import { SECTIONS } from '../../data/sections.js';
import { SKILLS } from '../../data/skills.js';
import { pct } from '../../utils/format.js';

const section = SECTIONS.find((s) => s.id === 'skills');

export default function SkillsPage() {
  return (
    <PageShell section={section}>
      <StaggerList style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {SKILLS.map((cat) => (
          <div key={cat.category} className="skills-category">
            {/* Category header */}
            <div className="skills-category__header">
              <div className="skills-category__icon">
                <Icon name={cat.icon} size={15} aria-hidden="true" />
              </div>
              <h4
                className="font-display"
                style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink-dark)' }}
              >
                {cat.category}
              </h4>
            </div>

            {/* Skill rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '0.25rem' }}>
              {cat.items.map((skill) => (
                <div key={skill.name} className="skill-row">
                  <span className="skill-name">{skill.name}</span>
                  <SkillBar level={skill.level} />
                  <span className="skill-pct">{pct(skill.level)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </StaggerList>
    </PageShell>
  );
}
