import React, { useState, KeyboardEvent } from 'react';
import { Code, Plus, X } from 'lucide-react';

interface SkillsFormProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onChange }) => {
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      onChange([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    onChange(skills.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <Code className="w-5 h-5 mr-2" />
        Навыки
      </h3>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="Добавьте навык (например, JavaScript, React, Node.js)"
        />
        <button
          onClick={addSkill}
          disabled={!newSkill.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors duration-200 flex items-center"
        >
          <Plus className="w-4 h-4 mr-1" />
          Добавить
        </button>
      </div>

      <div className="space-y-2">
        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center bg-blue-100 dark:bg-blue-900 
                           text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-2 text-blue-600 dark:text-blue-300 hover:text-blue-800 
                             dark:hover:text-blue-100 transition-colors duration-200"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Code className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Навыки еще не добавлены.</p>
            <p className="text-sm">Начните печатать и нажмите Enter для добавления.</p>
          </div>
        )}
      </div>

      {skills.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 
                       dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            💡 Совет: Добавьте как технические навыки (языки программирования, фреймворки), 
            так и soft skills (коммуникация, лидерство) для полноценного профиля.
          </p>
        </div>
      )}
    </div>
  );
};