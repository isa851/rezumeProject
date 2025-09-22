import React from 'react';
import { Resume } from '../../types';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Calendar } from 'lucide-react';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div id="resume-preview" className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
      <div className="border-b-2 border-gray-800 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {resume.personal_info.fullName || 'Ваше имя'}
        </h1>
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {resume.personal_info.email && (
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-1" />
              {resume.personal_info.email}
            </div>
          )}
          {resume.personal_info.phone && (
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              {resume.personal_info.phone}
            </div>
          )}
          {resume.personal_info.address && (
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {resume.personal_info.address}
            </div>
          )}
        </div>

        {(resume.personal_info.linkedin || resume.personal_info.github || resume.personal_info.website) && (
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-blue-600">
            {resume.personal_info.linkedin && (
              <div className="flex items-center">
                <Linkedin className="w-4 h-4 mr-1" />
                <a href={resume.personal_info.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>
            )}
            {resume.personal_info.github && (
              <div className="flex items-center">
                <Github className="w-4 h-4 mr-1" />
                <a href={resume.personal_info.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            )}
            {resume.personal_info.website && (
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                <a href={resume.personal_info.website} target="_blank" rel="noopener noreferrer">
                  Website
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {resume.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            Краткое описание
          </h2>
          <p className="text-gray-700 leading-relaxed">{resume.summary}</p>
        </div>
      )}

      {resume.work_experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            Опыт работы
          </h2>
          <div className="space-y-4">
            {resume.work_experience.map((exp) => (
              <div key={exp.id} className="border-l-2 border-blue-500 pl-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {exp.position}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(exp.startDate)} - {exp.current ? 'Настоящее время' : formatDate(exp.endDate)}
                  </div>
                </div>
                <p className="text-blue-600 font-medium mb-2">{exp.company}</p>
                {exp.description && (
                  <p className="text-gray-700 leading-relaxed text-sm">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            Образование
          </h2>
          <div className="space-y-3">
            {resume.education.map((edu) => (
              <div key={edu.id} className="border-l-2 border-green-500 pl-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-1" />
                    {edu.startYear} - {edu.endYear}
                  </div>
                </div>
                <p className="text-green-600 font-medium">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {resume.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
            Навыки
          </h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
        Создано в Resume Builder
      </div>
    </div>
  );
};