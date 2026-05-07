import { useState } from 'react';

export default function Challenge08() {
  const [skills, setSkills] = useState([{ id: crypto.randomUUID(), value: '' }]);

  const addSkill = () => {
    setSkills((prev) => [...prev, { id: crypto.randomUUID(), value: '' }]);
  };

  const removeSkill = (id) => {
    setSkills((prev) => prev.filter((skill) => skill.id !== id));
  };

  const updateSkill = (id, value) => {
    setSkills((prev) => prev.map((skill) => (skill.id === id ? { ...skill, value } : skill)));
  };

  return (
    <div className="solution-box">
      {skills.map((skill, index) => (
        <div key={skill.id} className="row">
          <input
            placeholder={`Skill ${index + 1}`}
            value={skill.value}
            onChange={(e) => updateSkill(skill.id, e.target.value)}
          />
          <button onClick={() => removeSkill(skill.id)}>Delete</button>
        </div>
      ))}
      <button onClick={addSkill}>Add Skill</button>
    </div>
  );
}
