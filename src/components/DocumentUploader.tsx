// components/DocumentUploader.tsx
'use client';
import React, { useState } from 'react';

interface DocumentUploaderProps {
  onDocumentUploaded: (filePath: string, fullUrl: string, fileName: string, fileType: string, fileSize: string) => void;
  currentDocumentUrl?: string;
  currentFileName?: string;
  currentFileType?: string;
}

export default function DocumentUploader({ 
  onDocumentUploaded, 
  currentDocumentUrl, 
  currentFileName,
  currentFileType 
}: DocumentUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Вынесите formatFileSize из uploadDocument
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const uploadDocument = async (file: File): Promise<{ 
    filePath: string; 
    fullUrl: string;
    fileName: string;
    fileType: string;
    fileSize: string;
  }> => {
    try {
      console.log('📤 Начало загрузки документа:', file.name, file.type, file.size);
      
      const formData = new FormData();
      formData.append('document', file);
      
      const response = await fetch('http://localhost:5000/api/upload/document', {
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
        fileType: data.mimetype || file.type,
        fileSize: data.size || formatFileSize(file.size) // Используем formatFileSize здесь
      };
    } catch (error) {
      console.error('❌ Ошибка загрузки документа:', error);
      throw error;
    }
  };

  const getFileType = (file: File): string => {
    if (file.type.includes('pdf')) return 'pdf';
    if (file.type.includes('msword') || file.type.includes('wordprocessingml')) return 'doc';
    if (file.name.endsWith('.doc')) return 'doc';
    if (file.name.endsWith('.docx')) return 'docx';
    return 'other';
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
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      const allowedExtensions = ['.pdf', '.doc', '.docx'];
      const fileExtension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
      
      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
        const errorMsg = `Неподдерживаемый формат файла. Разрешены: PDF, DOC, DOCX. Получен: ${file.type || fileExtension}`;
        console.error('❌', errorMsg);
        setError(errorMsg);
        return;
      }

      // Проверка размера файла (20MB)
      if (file.size > 20 * 1024 * 1024) {
        const errorMsg = `Размер файла не должен превышать 20MB. Получено: ${(file.size / 1024 / 1024).toFixed(2)}MB`;
        console.error('❌', errorMsg);
        setError(errorMsg);
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        console.log('🔄 Начало загрузки...');
        
        const { filePath, fullUrl, fileName, fileType, fileSize } = await uploadDocument(file);
        const detectedFileType = getFileType(file);
        
        console.log('✅ Загрузка завершена:', { filePath, fullUrl, fileName, fileType, fileSize });
        
        onDocumentUploaded(filePath, fullUrl, fileName, detectedFileType, fileSize);
      } catch (error) {
        console.error('❌ Ошибка загрузки:', error);
        setError('Ошибка загрузки документа: ' + (error instanceof Error ? error.message : 'Неизвестная ошибка'));
      } finally {
        setLoading(false);
      }
    }
  };

  const getFileTypeLabel = (type?: string): string => {
    if (!type) return 'Документ';
    
    if (type.includes('pdf')) return 'PDF';
    if (type.includes('doc')) return 'Word';
    return 'Файл';
  };

  const getFileIcon = (type?: string): string => {
    if (type === 'pdf') return '📄';
    if (type === 'doc' || type === 'docx') return '📝';
    return '📎';
  };

  return (
    <div className="space-y-2">
      {currentDocumentUrl && (
        <div className="mb-2 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{getFileIcon(currentFileType)}</span>
            <div>
              <p className="text-sm font-medium text-blue-300">
                {currentFileName || 'Документ'}
              </p>
              <p className="text-xs text-blue-400">
                {getFileTypeLabel(currentFileType)} • {currentDocumentUrl}
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex gap-2 items-center">
        <label className="flex-1">
          <input
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm text-center cursor-pointer">
            {loading ? '📤 Загрузка...' : '📄 Загрузить документ'}
          </div>
        </label>
        
        <input
          type="text"
          value={currentDocumentUrl || ''}
          onChange={(e) => onDocumentUploaded(e.target.value, e.target.value, currentFileName || 'Документ', currentFileType || '', '')}
          placeholder="Или введите URL документа"
          className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
        />
      </div>
      
      <div className="text-xs text-gray-400">
        💡 Поддерживаемые форматы: PDF, DOC, DOCX (макс. 20MB)
      </div>
      
      {error && (
        <div className="p-2 bg-red-500/20 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-xs">{error}</p>
        </div>
      )}
    </div>
  );
}