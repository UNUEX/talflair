'use client';
import React from 'react';
import { ContentType, LessonContent, ContentData, ImageContentData, DocumentContentData} from '@/types/lesson.types';
import VideoUploader from './VideoUploader';
import PresentationUploader from './PresentationUploader'; // Добавьте этот импорт
import ImageUploader from './ImageUploader';
import DocumentUploader from './DocumentUploader';

interface LessonContentManagerProps {
  contents: LessonContent[];
  onChange: (contents: LessonContent[]) => void;
  moduleIndex: number;
  lessonIndex: number;
}


export default function LessonContentManager({ 
  contents, 
  onChange, 
  moduleIndex, 
  lessonIndex 
}: LessonContentManagerProps) {
  
  const addContent = (type: ContentType) => {
    const newContent: LessonContent = {
      type,
      data: getDefaultData(type),
      order: contents.length
    };
    console.log('Adding content, calling onChange');
    onChange([...contents, newContent]);
  };

  const updateContent = (index: number, data: ContentData) => {
    console.log('🔄 Обновление контента:', { index, data });
    
    const updated = [...contents];
    updated[index].data = data;
    
    console.log('📝 Новые контенты:', updated);
    onChange(updated);
  };

  const removeContent = (index: number) => {
    console.log('🗑️ Удаление контента:', index);
    const newContents = contents.filter((_, i) => i !== index);
    onChange(newContents);
  };

  const moveContent = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === contents.length - 1)
    ) {
      return;
    }

    const newContents = [...contents];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    [newContents[index], newContents[newIndex]] = [newContents[newIndex], newContents[index]];
    
    // Обновляем порядок
    newContents.forEach((content, i) => {
      content.order = i;
    });
    
    console.log('📦 Перемещение контента:', { index, direction, newContents });
    onChange(newContents);
  };

  const getDefaultData = (type: ContentType): ContentData => {
    switch (type) {

      case 'video': return { url: '', type: 'external' };
      case 'presentation': return { url: '', title: '' };
      case 'image': return { 
  url: '', 
  alt: '', 
  caption: '', 
  textContent: '',
  displayMode: 'image-only' 
};
case 'document': return { 
  url: '', 
  title: '',
  fileType: 'pdf'
};
      default: return { url: '' };
    }
  };

  const getContentTypeLabel = (type: ContentType): string => {
    const labels = {
      video: '🎥 Видео',
      presentation: '📊 Презентация',
      image: '🖼️ Изображение',
      document: '📄 Документ',
    };
    return labels[type];
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap mb-4">
        <button 
          onClick={() => addContent('video')} 
          className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
        >
          + Видео
        </button>
        <button 
          onClick={() => addContent('presentation')} 
          className="px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
        >
          + Презентация
        </button>
        <button 
  onClick={() => addContent('image')} 
  className="px-3 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm"
>
  + Изображение
</button>
<button 
  onClick={() => addContent('document')} 
  className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
>
  + Документ
</button>
      </div>

      {contents.length === 0 && (
        <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg">
          Добавьте контент к уроку используя кнопки выше
        </div>
      )}

      {contents.map((content, index) => (
        <div key={index} className="border border-indigo-500/30 rounded-lg p-4 bg-black/20">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-white">{getContentTypeLabel(content.type)}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => moveContent(index, 'up')}
                disabled={index === 0}
                className="px-2 py-1 bg-gray-500 text-white rounded text-xs disabled:opacity-50"
              >
                ↑
              </button>
              <button 
                onClick={() => moveContent(index, 'down')}
                disabled={index === contents.length - 1}
                className="px-2 py-1 bg-gray-500 text-white rounded text-xs disabled:opacity-50"
              >
                ↓
              </button>
              <button 
                onClick={() => removeContent(index)} 
                className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
          
          <ContentEditor 
            type={content.type} 
            data={content.data} 
            onChange={(data) => updateContent(index, data)}
            moduleIndex={moduleIndex}
            lessonIndex={lessonIndex}
            contentIndex={index}
          />
        </div>
      ))}
    </div>
  );
}

// Базовый редактор контента
function ContentEditor({ 
  type, 
  data, 
  onChange, 
  moduleIndex, 
  lessonIndex, 
  contentIndex 
}: { 
  type: ContentType; 
  data: ContentData; 
  onChange: (data: ContentData) => void;
  moduleIndex: number;
  lessonIndex: number;
  contentIndex: number;
}) {
  switch (type) {

  // В ContentEditor добавьте case для 'image':
case 'document':
  const documentData = data as DocumentContentData; // Переименовали переменную
  return (
    <div className="space-y-2">
      <DocumentUploader
        onDocumentUploaded={(filePath: string, fullUrl: string, fileName: string, fileType: string, fileSize: string) => {
          onChange({ 
            ...documentData, 
            url: filePath, 
            fileName, 
            fileType: fileType as any,
            fileSize 
          });
        }}
        currentDocumentUrl={documentData.url}
        currentFileName={documentData.fileName}
        currentFileType={documentData.fileType}
      />
      
      <input
        type="text"
        value={documentData.title || ''}
        onChange={(e) => onChange({ ...documentData, title: e.target.value })}
        placeholder="Название документа"
        className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
      />
    </div>
  );
  
case 'image':
  const imageData = data as ImageContentData;
  return (
    <div className="space-y-4">
      {/* Выбор режима отображения */}
      <div className="flex gap-2 mb-4">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={imageData.displayMode === 'image-only'}
            onChange={() => onChange({ ...imageData, displayMode: 'image-only' })}
            className="text-indigo-500"
          />
          <span className="text-sm text-gray-300">Только изображение</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={imageData.displayMode === 'text-only'}
            onChange={() => onChange({ ...imageData, displayMode: 'text-only' })}
            className="text-indigo-500"
          />
          <span className="text-sm text-gray-300">Только текст</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={imageData.displayMode === 'image-with-text'}
            onChange={() => onChange({ ...imageData, displayMode: 'image-with-text' })}
            className="text-indigo-500"
          />
          <span className="text-sm text-gray-300">Изображение + текст</span>
        </label>
      </div>

      {/* Блок изображения (показывается если не text-only) */}
      {(imageData.displayMode === 'image-only' || imageData.displayMode === 'image-with-text') && (
        <div className="space-y-2">
          <ImageUploader
            onImageUploaded={(filePath: string, fullUrl: string) => {
              console.log('✅ Изображение загружено в редакторе:', { filePath, fullUrl });
              onChange({ ...imageData, url: filePath });
            }}
            currentImageUrl={imageData.url}
          />
          
          <input
            type="text"
            value={imageData.alt || ''}
            onChange={(e) => onChange({ ...imageData, alt: e.target.value })}
            placeholder="Описание изображения (alt text)"
            className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
          />
          
          <input
            type="text"
            value={imageData.caption || ''}
            onChange={(e) => onChange({ ...imageData, caption: e.target.value })}
            placeholder="Подпись к изображению"
            className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
          />
        </div>
      )}

      {/* Блок текста (показывается если не image-only) */}
      {(imageData.displayMode === 'text-only' || imageData.displayMode === 'image-with-text') && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">Текстовый контент</label>
          <textarea
            value={imageData.textContent || ''}
            onChange={(e) => onChange({ ...imageData, textContent: e.target.value })}
            placeholder="Введите текстовый контент..."
            rows={4}
            className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
          />
        </div>
      )}
    </div>
  );
    
    case 'video':
      const videoData = data as { url: string; type: 'youtube' | 'uploaded' | 'external' };
      
      const determineVideoType = (url: string): 'youtube' | 'uploaded' | 'external' => {
        if (!url) return 'external';
        
        // Более точное определение YouTube
        if (url.includes('youtube.com/watch') || 
            url.includes('youtu.be/') || 
            url.includes('youtube.com/embed') ||
            url.includes('youtube.com/v/')) {
          return 'youtube';
        }
        
        // Загруженные видео
        if (url.startsWith('/uploads/videos/')) {
          return 'uploaded';
        }
        
        return 'external';
      };

      // Автоматически определяем тип при изменении URL
      const handleUrlChange = (url: string) => {
        const detectedType = determineVideoType(url);
        console.log('🎯 Определен тип видео:', { url, detectedType });
        onChange({ ...videoData, url, type: detectedType });
      };

      return (
        <div className="space-y-2">
          <VideoUploader
            onVideoUploaded={(filePath: string, fullUrl: string) => {
              console.log('📹 Видео загружено:', { filePath, fullUrl });
              onChange({ ...videoData, url: filePath, type: 'uploaded' });
            }}
            currentVideoUrl={videoData.url}
            moduleIndex={moduleIndex}
            lessonIndex={lessonIndex}
          />
          
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={videoData.url}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="URL видео (YouTube или загруженное)"
              className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
            />
          </div>
          
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Тип:</span>
            <span className={`px-2 py-1 rounded ${
              videoData.type === 'youtube' ? 'bg-red-500/20 text-red-300' :
              videoData.type === 'uploaded' ? 'bg-green-500/20 text-green-300' :
              'bg-blue-500/20 text-blue-300'
            }`}>
              {videoData.type === 'youtube' ? 'YouTube' : 
               videoData.type === 'uploaded' ? 'Загруженное' : 'Внешнее'}
            </span>
            {videoData.type === 'youtube' && (
              <span className="text-yellow-400">✓ Автоопределение YouTube</span>
            )}
          </div>
        </div>
      );
    
    case 'presentation':
      const docData = data as { url: string; title?: string; fileName?: string; fileType?: string };
     
      if (type === 'presentation') {
        return (
          <div className="space-y-2">
            <PresentationUploader
              onPresentationUploaded={(filePath: string, fullUrl: string, fileName: string, fileType: string) => {
                onChange({ 
                  ...docData, 
                  url: filePath, 
                  fileName, 
                  fileType 
                });
              }}
              currentPresentationUrl={docData.url}
              currentFileName={docData.fileName}
              currentFileType={docData.fileType}
            />
            
            <input
              type="text"
              value={docData.title || ''}
              onChange={(e) => onChange({ ...docData, title: e.target.value })}
              placeholder="Название презентации"
              className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
            />
          </div>
        );
      }
      
      // Для документов оставьте старую логику
      return (
        <div className="space-y-2">
          <input
            type="text"
            value={docData.url}
            onChange={(e) => onChange({ ...docData, url: e.target.value })}
            placeholder="URL файла"
            className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
          />
          {docData.title !== undefined && (
            <input
              type="text"
              value={docData.title || ''}
              onChange={(e) => onChange({ ...docData, title: e.target.value })}
              placeholder="Название"
              className="w-full px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
            />
          )}
        </div>
      );
    
    default:
      return (
        <div className="text-center py-4 text-gray-400">
          Редактор для {type} в разработке
        </div>
      );
  }
}