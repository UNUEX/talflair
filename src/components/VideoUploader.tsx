'use client';
import React, { useState } from 'react';

interface VideoUploaderProps {
  onVideoUploaded: (filePath: string, fullUrl: string) => void;
  currentVideoUrl?: string;
  moduleIndex: number;
  lessonIndex: number;
}

export default function VideoUploader({ 
  onVideoUploaded, 
  currentVideoUrl, 
  moduleIndex, 
  lessonIndex 
}: VideoUploaderProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const normalizeVideoUrl = (url: string): string => {
    if (!url) return '';
    
    // Если это загруженное видео, убедимся что путь правильный
    if (url.startsWith('/uploads/videos/')) {
      return url;
    }
    
    // Для YouTube URL нормализуем
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return url;
    }
    
    return url;
  };

  // Функция для получения YouTube ID из URL
  const getYouTubeId = (url: string): string => {
    if (!url) return '';
    
    console.log('Processing YouTube URL:', url);
    
    try {
      let videoId = '';
      
      const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
      const match = url.match(regExp);
      
      if (match && match[7] && match[7].length === 11) {
        videoId = match[7];
      } 
      else if (url.includes('youtu.be/')) {
        const shortMatch = url.split('youtu.be/')[1];
        if (shortMatch && shortMatch.length >= 11) {
          videoId = shortMatch.substring(0, 11);
        }
      }
      else if (url.includes('v=')) {
        const paramMatch = url.split('v=')[1];
        if (paramMatch) {
          const ampersandPosition = paramMatch.indexOf('&');
          videoId = ampersandPosition !== -1 ? paramMatch.substring(0, ampersandPosition) : paramMatch;
        }
      }
      
      console.log('Extracted YouTube ID:', videoId);
      return videoId;
    } catch (error) {
      console.error('Error extracting YouTube ID:', error);
      return '';
    }
  };

  // УЛУЧШЕННАЯ функция для определения типа видео по URL
  const getVideoType = (url: string): 'youtube' | 'uploaded' | 'external' => {
    if (!url) return 'external';
    
    // YouTube URL patterns
    const youtubePatterns = [
      /youtube\.com\/watch\?v=/,
      /youtu\.be\//,
      /youtube\.com\/embed\//,
      /youtube\.com\/v\//
    ];
    
    for (const pattern of youtubePatterns) {
      if (pattern.test(url)) {
        console.log('✅ Определен YouTube URL:', url);
        return 'youtube';
      }
    }
    
    // Uploaded videos
    if (url.startsWith('/uploads/videos/')) {
      console.log('✅ Определено загруженное видео:', url);
      return 'uploaded';
    }
    
    console.log('⚠️ Внешнее видео:', url);
    return 'external';
  };

  const uploadVideo = async (file: File): Promise<{ filePath: string; fullUrl: string }> => {
    try {
      const formData = new FormData();
      formData.append('video', file);
      
      const response = await fetch('http://localhost:5000/api/upload/video', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      
      if (!response.ok) throw new Error('Ошибка загрузки видео');
      
      const data = await response.json();
      return { filePath: data.filePath, fullUrl: data.fullUrl };
    } catch (error) {
      console.error('Ошибка загрузки видео:', error);
      throw error;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      if (!file.type.startsWith('video/')) {
        setError('Пожалуйста, выберите видео файл');
        return;
      }

      if (file.size > 500 * 1024 * 1024) {
        setError('Размер файла не должен превышать 500MB');
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        const { filePath, fullUrl } = await uploadVideo(file);
        
        // Нормализуем путь к видео
        const normalizedPath = normalizeVideoUrl(filePath);
        console.log('✅ Видео загружено:', { filePath, normalizedPath, fullUrl, type: 'uploaded' });
        
        onVideoUploaded(normalizedPath, fullUrl);
      } catch (error) {
        console.error('Upload error:', error);
        setError('Ошибка загрузки видео: ' + (error instanceof Error ? error.message : 'Неизвестная ошибка'));
      } finally {
        setLoading(false);
      }
    }
  };

  // ОБНОВЛЕННЫЙ рендер превью с улучшенной обработкой YouTube
  const renderVideoPreview = () => {
    if (!currentVideoUrl) return null;

    const videoType = getVideoType(currentVideoUrl);
    console.log('🎬 Рендер превью:', { url: currentVideoUrl, type: videoType });
    
    if (videoType === 'youtube') {
      const youtubeId = getYouTubeId(currentVideoUrl);
      console.log('📹 YouTube ID для превью:', youtubeId);
      
      if (!youtubeId) {
        return (
          <div className="mb-2 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
            <p className="text-yellow-300 text-sm">Неверный YouTube URL</p>
            <p className="text-yellow-400 text-xs mt-1">{currentVideoUrl}</p>
          </div>
        );
      }
      
      return (
        <div className="mb-2">
          <div className="relative pt-[56.25%] rounded-lg overflow-hidden bg-black shadow-lg">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
              className="absolute top-0 left-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="YouTube video preview"
            />
          </div>
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-green-400">✅ YouTube видео</p>
            <p className="text-xs text-gray-400 truncate">{currentVideoUrl}</p>
          </div>
        </div>
      );
    } 
    else if (videoType === 'uploaded' && currentVideoUrl.startsWith('/uploads/')) {
      return (
        <div className="mb-2">
          <video 
            controls 
            className="w-full rounded-lg max-h-48 bg-black shadow-lg"
            src={`http://localhost:5000${currentVideoUrl}`}
          >
            Ваш браузер не поддерживает видео.
          </video>
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-blue-400">✅ Загруженное видео</p>
            <p className="text-xs text-gray-400 truncate">{currentVideoUrl}</p>
          </div>
        </div>
      );
    }
    else {
      return (
        <div className="mb-2 p-3 bg-gray-800 rounded-lg border border-gray-600">
          <p className="text-sm text-gray-300">🌐 Внешнее видео:</p>
          <p className="text-xs text-gray-400 break-all mt-1">{currentVideoUrl}</p>
        </div>
      );
    }
  };

  // ОБРАБОТЧИК для ручного ввода URL с автоматическим определением типа
  const handleUrlInputChange = (url: string) => {
    console.log('📝 Ввод URL:', url);
    
    // Автоматически определяем тип при вводе
    const detectedType = getVideoType(url);
    console.log('🎯 Автоопределение типа:', detectedType);
    
    onVideoUploaded(url, url);
  };

  return (
    <div className="space-y-2">
      {renderVideoPreview()}
      
      <div className="flex gap-2 items-center">
        <label className="flex-1">
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm text-center cursor-pointer">
            {loading ? '📤 Загрузка...' : '📹 Загрузить видео'}
          </div>
        </label>
        
        <input
          type="text"
          value={currentVideoUrl || ''}
          onChange={(e) => handleUrlInputChange(e.target.value)}
          placeholder="Или введите URL видео (YouTube или другой)"
          className="flex-1 px-3 py-2 bg-black/50 border border-indigo-500/30 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300 text-gray-200 text-sm"
        />
      </div>
      
      {currentVideoUrl && (
        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-400">Тип:</span>
          <span className={`px-2 py-1 rounded ${
            getVideoType(currentVideoUrl) === 'youtube' ? 'bg-red-500/20 text-red-300' :
            getVideoType(currentVideoUrl) === 'uploaded' ? 'bg-green-500/20 text-green-300' :
            'bg-blue-500/20 text-blue-300'
          }`}>
            {getVideoType(currentVideoUrl) === 'youtube' ? 'YouTube' : 
             getVideoType(currentVideoUrl) === 'uploaded' ? 'Загруженное' : 'Внешнее'}
          </span>
        </div>
      )}
      
      {error && (
        <div className="p-2 bg-red-500/20 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-xs">{error}</p>
        </div>
      )}
    </div>
  );
}