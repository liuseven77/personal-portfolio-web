import { useState } from 'react';
import { Code2 } from 'lucide-react';
import type { Skill } from '../../data/skills';

/** 熟练度点阵：5 个点，点亮 level 个 */
function LevelDots({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`熟练度 ${level}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            i < level ? 'bg-accent' : 'bg-bg-tertiary'
          }`}
        />
      ))}
    </span>
  );
}

/** 单个技能行：图标 + 名称 + 熟练度 */
export function SkillRow({ skill }: { skill: Skill }) {
  const [iconError, setIconError] = useState(false);
  return (
    <li className="flex items-center justify-between gap-3 rounded-md px-2 py-2 transition-colors duration-200 hover:bg-white/5">
      <span className="flex items-center gap-3">
        {iconError ? (
          <Code2 size={18} className="text-accent" />
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${skill.icon}/FF6B2B`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="h-[18px] w-[18px]"
            onError={() => setIconError(true)}
          />
        )}
        <span className="text-sm font-medium text-text-primary">{skill.name}</span>
      </span>
      {skill.level && <LevelDots level={skill.level} />}
    </li>
  );
}
