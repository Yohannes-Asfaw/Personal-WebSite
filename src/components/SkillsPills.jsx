import { skills } from '../data/resume';

export function SkillsPills() {
  const allSkills = [...skills.languages, ...skills.frameworks, ...skills.databases];

  return (
    <div className="skills-pills">
      {allSkills.map((skill) => (
        <span key={skill} className="skills-pills__item">{skill}</span>
      ))}
    </div>
  );
}
