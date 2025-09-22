import React, { useState, useEffect } from 'react';
import { Resume, PersonalInfo, WorkExperience, Education } from '../../types';
import { useResume } from '../../hooks/useResume';
import { PDFGenerator } from '../../utils/pdfGenerator';
import { PersonalInfoForm } from './PersonalInfoForm';
import { WorkExperienceForm } from './WorkExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ResumePreview } from './ResumePreview';
import { ThemeToggle } from '../ThemeToggle';
import { Download, Save, RotateCcw, FileText, Home } from 'lucide-react';

interface ResumeBuilderProps {
  onBack: () => void;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ onBack }) => {
  const { resume, saveResume, clearResume } = useResume();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);

  const [currentResume, setCurrentResume] = useState<Resume>(resume);

  useEffect(() => {
    setCurrentResume(resume);
    setLoading(false);
  }, [resume]);

  const updatePersonalInfo = (personalInfo: PersonalInfo) => {
    setCurrentResume(prev => ({ ...prev, personal_info: personalInfo }));
  };

  const updateWorkExperience = (workExperience: WorkExperience[]) => {
    setCurrentResume(prev => ({ ...prev, work_experience: workExperience }));
  };

  const updateEducation = (education: Education[]) => {
    setCurrentResume(prev => ({ ...prev, education }));
  };

  const updateSkills = (skills: string[]) => {
    setCurrentResume(prev => ({ ...prev, skills }));
  };

  const updateSummary = (summary: string) => {
    setCurrentResume(prev => ({ ...prev, summary }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveResume(currentResume);
      
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
      notification.textContent = 'Резюме сохранено!';
      document.body.appendChild(notification);
      setTimeout(() => document.body.removeChild(notification), 3000);
    } catch (error) {
      console.error('Error saving resume:', error);
      
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
      notification.textContent = 'Ошибка сохранения';
      document.body.appendChild(notification);
      setTimeout(() => document.body.removeChild(notification), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleGeneratePDF = async () => {
    setGenerating(true);
    try {
      const fileName = `${currentResume.personal_info.fullName.replace(/\s+/g, '_')}_Resume.pdf` || 'resume.pdf';
      await PDFGenerator.generateFromElement('resume-preview', fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleClear = () => {
    if (confirm('Вы уверены, что хотите очистить все данные резюме?')) {
      clearResume();
      setCurrentResume(resume);
    }
  };

  const handleBack = () => {
    try {
      onBack();
    } catch (error) {
      console.error('Error going back:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Загрузка резюме...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FileText className="w-8 h-8 text-blue-500 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Resume Builder
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg 
                           hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed
                           transition-colors duration-200"
              >
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Сохранение...' : 'Сохранить'}
              </button>

              <button
                onClick={handleGeneratePDF}
                disabled={generating}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg 
                           hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed
                           transition-colors duration-200"
              >
                <Download className="w-4 h-4 mr-2" />
                {generating ? 'Генерация...' : 'Скачать PDF'}
              </button>

              <button
                onClick={handleClear}
                className="flex items-center px-4 py-2 text-red-600 dark:text-red-400 
                           hover:text-red-800 dark:hover:text-red-300 transition-colors duration-200"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Очистить
              </button>

              <button
                onClick={handleBack}
                className="flex items-center px-4 py-2 text-gray-600 dark:text-gray-300 
                           hover:text-gray-800 dark:hover:text-white transition-colors duration-200"
              >
                <Home className="w-4 h-4 mr-2" />
                На главную
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Краткое описание
              </h3>
              <textarea
                value={currentResume.summary || ''}
                onChange={(e) => updateSummary(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md 
                           focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Напишите краткое описание о себе, своем опыте и карьерных целях..."
              />
            </div>

            <PersonalInfoForm 
              personalInfo={currentResume.personal_info} 
              onChange={updatePersonalInfo} 
            />
            
            <WorkExperienceForm 
              workExperience={currentResume.work_experience} 
              onChange={updateWorkExperience} 
            />
            
            <EducationForm 
              education={currentResume.education} 
              onChange={updateEducation} 
            />
            
            <SkillsForm 
              skills={currentResume.skills} 
              onChange={updateSkills} 
            />
          </div>

          <div className="xl:sticky xl:top-8">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                Предпросмотр
              </h3>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ minHeight: '800px' }}>
                <ResumePreview resume={currentResume} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};