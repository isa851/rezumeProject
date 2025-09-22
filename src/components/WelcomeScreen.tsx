import React from 'react';
import { FileText, User, Briefcase, GraduationCap, Code, Download } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 
                    dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 
                          rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Resume Builder
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Создайте профессиональное резюме за несколько минут. 
            Заполните форму, посмотрите предпросмотр и скачайте PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center">
            <User className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Личная информация
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Контакты и ссылки на соцсети
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center">
            <Briefcase className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Опыт работы
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Должности и достижения
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center">
            <GraduationCap className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Образование
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Учебные заведения и степени
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center">
            <Code className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Навыки
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Технические и soft skills
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Почему выбирают наш конструктор?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full 
                              flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Предпросмотр в реальном времени
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Видите изменения мгновенно при заполнении формы
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full 
                              flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Скачивание PDF
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Готовое резюме в профессиональном формате
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full 
                              flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Автосохранение
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Данные сохраняются автоматически в браузере
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onStart}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white 
                       px-8 py-4 rounded-xl text-lg font-semibold
                       hover:from-blue-600 hover:to-purple-700 
                       transform hover:scale-105 transition-all duration-200
                       shadow-lg hover:shadow-xl"
          >
            Создать резюме
          </button>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
            Никакой регистрации не требуется
          </p>
        </div>
      </div>
    </div>
  );
};