// ImageUploader.tsx
'use client';
import React, { useState } from 'react';

interface ImageUploaderProps {
  onImageUploaded?: (filePath: string, fullUrl: string) => void;
  onInsertToText?: (imageMarkdown: string) => void;
  currentImageUrl?: string;
  moduleIndex?: number;
  lessonIndex?: number;
  forTextContent?: boolean;
  showPreview?: boolean;
  compact?: boolean;
}

export default function ImageUploader({ 
  onImageUploaded, 
  onInsertToText,
  currentImageUrl,
  moduleIndex,
  lessonIndex,
  forTextContent = false,
  showPreview = true,
  compact = false
}: ImageUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

// ImageUploader.tsx
const uploadImage = async (file: File): Promise<{ filePath: string; fullUrl: string }> => {
  try {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch('http://localhost:5000/api/upload/image', {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ошибка загрузки: ${errorText}`);
    }
    
    const data = await response.json();
    console.log('✅ Изображение загружено:', data);
    
    // ВАЖНО: Возвращаем правильные пути как в видео системе
    return { 
      filePath: data.filePath || `/uploads/images/${data.filename}`,
      fullUrl: data.fullUrl || `http://localhost:5000${data.filePath || `/uploads/images/${data.filename}`}`
    };
  } catch (error) {
    console.error('❌ Ошибка загрузки изображения:', error);
    throw error;
  }
};

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Проверка типа файла
      if (!file.type.startsWith('image/')) {
        setError('Пожалуйста, выберите файл изображения');
        return;
      }

      // Проверка размера файла (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Размер файла не должен превышать 5MB');
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        const { filePath, fullUrl } = await uploadImage(file);
        
        // Если используется для текстового контента
        if (forTextContent && onInsertToText) {
          const imageMarkdown = `\n![Описание изображения](${fullUrl})\n`;
          onInsertToText(imageMarkdown);
        }
        
        // Вызываем callback для загрузки изображения
        if (onImageUploaded) {
          onImageUploaded(filePath, fullUrl);
        }
        
      } catch (error) {
        setError('Ошибка загрузки изображения');
      } finally {
        setLoading(false);
      }
    }
  };

  if (compact) {
    return (
      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm text-center cursor-pointer flex items-center gap-2">
            {loading ? '📤 Загрузка...' : '🖼️ Загрузить изображение'}
          </div>
        </label>
        
        {error && (
          <p className="text-red-400 text-xs">{error}</p>
        )}
      </div>
    );
  }

  // Рендер для текстового контента (компактный)
  if (forTextContent) {
    return (
      <div className="space-y-2">
        <div className="flex gap-2 items-center">
          <label className="flex-1">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm text-center cursor-pointer">
              {loading ? '📤 Загрузка...' : '🖼️ Загрузить изображение'}
            </div>
          </label>
          
          <input
            type="text"
            value={currentImageUrl || ''}
            onChange={(e) => onImageUploaded && onImageUploaded(e.target.value, e.target.value)}
            placeholder="Или введите URL изображения"
            className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
          />
        </div>
        
        {error && (
          <p className="text-red-400 text-xs">{error}</p>
        )}
      </div>
    );
  }

  // Рендер для обычной загрузки изображений (полная версия)
  return (
    <div className="space-y-2">
      {currentImageUrl && (
        <div className="mb-2">
          <img 
            src={currentImageUrl.startsWith('/uploads/') 
              ? `http://localhost:5000${currentImageUrl}`
              : currentImageUrl
            } 
            alt="Preview" 
            className="w-32 h-32 object-cover rounded-lg border border-indigo-500/30"
          />
        </div>
      )}
      
      <div className="flex gap-2 items-center">
        <label className="flex-1">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm text-center cursor-pointer">
            {loading ? 'Загрузка...' : 'Загрузить изображение'}
          </div>
        </label>
        
        <input
          type="text"
          value={currentImageUrl || ''}
          onChange={(e) => onImageUploaded && onImageUploaded(e.target.value, e.target.value)}
          placeholder="Или введите URL изображения"
          className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
        />
      </div>
      
      {error && (
        <p className="text-red-400 text-xs">{error}</p>
      )}
    </div>
  );
}