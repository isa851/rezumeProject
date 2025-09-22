import { Resume } from '../types';
import { useLocalStorage } from './useLocalStorage';

const initialResume: Resume = {
  personal_info: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    website: '',
  },
  work_experience: [],
  education: [],
  skills: [],
  summary: '',
};

export const useResume = () => {
  const [resume, setResume] = useLocalStorage<Resume>('resume-data', initialResume);

  const saveResume = async (resumeData: Resume) => {
    return new Promise<Resume>((resolve) => {
      setTimeout(() => {
        const savedResume = {
          ...resumeData,
          id: resumeData.id || Date.now().toString(),
          updated_at: new Date().toISOString(),
          created_at: resumeData.created_at || new Date().toISOString(),
        };
        setResume(savedResume);
        resolve(savedResume);
      }, 500); 
    });
  };

  const clearResume = () => {
    setResume(initialResume);
  };

  return {
    resume,
    setResume,
    saveResume,
    clearResume,
  };
};