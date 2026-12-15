'use client';
import React, { useState } from 'react';

interface PresentationUploaderProps {
  onPresentationUploaded: (filePath: string, fullUrl: string, fileName: string, fileType: string) => void;
  currentPresentationUrl?: string;
  currentFileName?: string;
  currentFileType?: string;
}

export default function PresentationUploader({ 
  onPresentationUploaded, 
  currentPresentationUrl, 
  currentFileName,
  currentFileType 
}: PresentationUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadPresentation = async (file: File): Promise<{ 
    filePath: string; 
    fullUrl: string;
    fileName: string;
    fileType: string;
  }> => {
    try {
      console.log('📤 Начало загрузки презентации:', file.name, file.type, file.size);
      
      const formData = new FormData();
      formData.append('presentation', file);
      
      const response = await fetch('http://localhost:5000/api/upload/presentation', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      
      console.log('📡 Ответ сервера:', response.status, response.statusText);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Ошибка ответа сервера:', errorText);
        throw new Error(`Ошибка сервера: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('✅ Данные от сервера:', data);
      
      return { 
        filePath: data.filePath || data.url,
        fullUrl: data.fullUrl || `http://localhost:5000${data.filePath || data.url}`,
        fileName: data.originalName || file.name,
        fileType: data.mimetype || file.type
      };
    } catch (error) {
      console.error('❌ Ошибка загрузки презентации:', error);
      throw error;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      console.log('📄 Выбран файл:', {
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified
      });
      
      // Проверка типа файла
      const allowedTypes = [
        'application/pdf',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.openxmlformats-officedocument.presentationml.slideshow'
      ];
      
      const allowedExtensions = ['.pdf', '.ppt', '.pptx'];
      const fileExtension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
      
      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
        const errorMsg = `Неподдерживаемый формат файла. Разрешены: PDF, PPT, PPTX. Получен: ${file.type || fileExtension}`;
        console.error('❌', errorMsg);
        setError(errorMsg);
        return;
      }

      // Проверка размера файла (50MB)
      if (file.size > 50 * 1024 * 1024) {
        const errorMsg = `Размер файла не должен превышать 50MB. Получено: ${(file.size / 1024 / 1024).toFixed(2)}MB`;
        console.error('❌', errorMsg);
        setError(errorMsg);
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        console.log('🔄 Начало загрузки...');
        
        const { filePath, fullUrl, fileName, fileType } = await uploadPresentation(file);
        
        console.log('✅ Загрузка завершена:', { filePath, fullUrl, fileName, fileType });
        
        onPresentationUploaded(filePath, fullUrl, fileName, fileType);
      } catch (error) {
        console.error('❌ Ошибка загрузки:', error);
        setError('Ошибка загрузки презентации: ' + (error instanceof Error ? error.message : 'Неизвестная ошибка'));
      } finally {
        setLoading(false);
      }
    }
  };

  // ... остальной код компонента без изменений
  const getFileTypeLabel = (type?: string): string => {
    if (!type) return 'Файл';
    
    if (type.includes('pdf')) return 'PDF';
    if (type.includes('powerpoint') || type.includes('presentation')) return 'PowerPoint';
    return type.split('/')[1]?.toUpperCase() || 'Файл';
  };

  return (
    <div className="space-y-2">
      {currentPresentationUrl && (
        <div className="mb-2 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">📊</span>
            <div>
              <p className="text-sm font-medium text-purple-300">
                {currentFileName || 'Презентация'}
              </p>
              <p className="text-xs text-purple-400">
                {getFileTypeLabel(currentFileType)} • {currentPresentationUrl}
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex gap-2 items-center">
        <label className="flex-1">
          <input
            type="file"
            accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm text-center cursor-pointer">
            {loading ? '📤 Загрузка...' : '📊 Загрузить презентацию'}
          </div>
        </label>
        
        <input
          type="text"
          value={currentPresentationUrl || ''}
          onChange={(e) => onPresentationUploaded(e.target.value, e.target.value, currentFileName || 'Презентация', currentFileType || '')}
          placeholder="Или введите URL презентации"
          className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
        />
      </div>
      
      <div className="text-xs text-gray-400">
        💡 Поддерживаемые форматы: PDF, PPT, PPTX (макс. 50MB)
      </div>
      
      {error && (
        <div className="p-2 bg-red-500/20 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-xs">{error}</p>
        </div>
      )}
    </div>
  );
}