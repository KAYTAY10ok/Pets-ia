import React from 'react';
import { AiResponse, ResponseType } from '../types';

interface ResponseBubbleProps {
  response: AiResponse | null;
  isLoading: boolean;
  onDownload: (content: string, filename: string, type: ResponseType) => void;
  onClose: () => void;
}

export const ResponseBubble: React.FC<ResponseBubbleProps> = ({ response, isLoading, onDownload, onClose }) => {
  if (!response && !isLoading) return null;

  return (
    <div className="absolute bottom-24 left-4 right-4 z-50 animate-bounce-slow" style={{ animationDuration: '4s' }}>
      <div className="bg-white border-2 border-gray-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 relative font-pixel text-lg leading-tight">
        
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 flex items-center justify-center text-xs border border-black hover:bg-red-600"
        >
            X
        </button>

        {isLoading ? (
          <div className="flex items-center space-x-2 text-gray-500">
            <span className="animate-spin h-4 w-4 border-2 border-gray-500 border-t-transparent rounded-full"></span>
            <span>Processing...</span>
          </div>
        ) : (
          <div className="space-y-2">
            
            {/* TEXT MODE */}
            {response?.type === ResponseType.TEXT && (
              <p className="text-gray-900">{response.content}</p>
            )}

            {/* IMAGE MODE - Just download icon as requested */}
            {response?.type === ResponseType.IMAGE && (
              <div className="flex flex-col items-center justify-center py-2">
                <p className="mb-2 text-sm text-gray-600">Image Ready</p>
                <button 
                  onClick={() => onDownload(response.content, response.filename || 'image.png', ResponseType.IMAGE)}
                  className="bg-green-500 hover:bg-green-600 text-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all flex items-center space-x-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download Art</span>
                </button>
              </div>
            )}

            {/* CODE MODE - Preview + Download */}
            {response?.type === ResponseType.CODE && (
              <div className="w-full">
                <div className="bg-gray-800 text-green-400 p-2 text-xs font-mono mb-2 overflow-hidden h-16 border border-black opacity-80">
                  {response.content.substring(0, 100)}...
                </div>
                <button 
                  onClick={() => onDownload(response.content, response.filename || 'code.txt', ResponseType.CODE)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download Code</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Triangle pointer for speech bubble */}
        <div className="absolute -bottom-3 left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-black"></div>
        <div className="absolute -bottom-[9px] left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white"></div>
      </div>
    </div>
  );
};