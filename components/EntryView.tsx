
import React from 'react';
import { DiaryEntry } from '../types';

interface EntryViewProps {
  entry: DiaryEntry;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
  onRetryAnalysis: () => void;
  isAnalyzing: boolean;
}

const EntryView: React.FC<EntryViewProps> = ({ entry, onEdit, onDelete, onClose, onRetryAnalysis, isAnalyzing }) => {
  const formattedDate = new Date(entry.date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-12">
        <button onClick={onClose} className="group flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors">
          <i className="fas fa-arrow-left"></i>
          <span className="text-sm font-medium">목록으로</span>
        </button>
        <div className="flex gap-3">
          <button 
            onClick={onEdit} 
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center transition-colors shadow-sm"
            title="수정하기"
          >
            <i className="fas fa-pen-nib text-sm"></i>
          </button>
          <button 
            onClick={() => { if(confirm('이 일기를 삭제하시겠습니까?')) onDelete(); }}
            className="w-10 h-10 rounded-full bg-white border border-red-100 text-red-400 hover:bg-red-50 flex items-center justify-center transition-colors shadow-sm"
            title="삭제하기"
          >
            <i className="fas fa-trash text-sm"></i>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="mb-8">
            <span className="text-indigo-500 font-semibold text-xs uppercase tracking-widest block mb-3">{formattedDate}</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 leading-tight">{entry.title}</h1>
          </div>
          <div className="prose prose-slate max-w-none">
            <p className="text-lg md:text-xl text-slate-600 leading-loose whitespace-pre-wrap font-light">
              {entry.content}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 sticky top-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fas fa-sparkles text-indigo-400"></i>
                AI 마인드 분석
              </h3>
              {entry.aiAnalysis && !isAnalyzing && (
                <button 
                  onClick={onRetryAnalysis}
                  className="text-[10px] text-indigo-400 hover:text-indigo-600 transition-colors font-bold uppercase tracking-tighter"
                >
                  새로고침
                </button>
              )}
            </div>
            
            {isAnalyzing ? (
              <div className="space-y-6 animate-pulse">
                <div className="h-4 bg-slate-100 rounded w-1/3"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-50 rounded w-full"></div>
                  <div className="h-3 bg-slate-50 rounded w-5/6"></div>
                </div>
                <div className="h-24 bg-indigo-50/50 rounded-2xl"></div>
              </div>
            ) : entry.aiAnalysis ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">오늘의 감정</span>
                  <p className="text-xl font-bold text-indigo-600">{entry.aiAnalysis.sentiment}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">한 줄 요약</span>
                  <p className="text-sm text-slate-600 italic leading-relaxed">"{entry.aiAnalysis.summary}"</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">당신에게 전하는 말</span>
                  <div className="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100/50">
                    <p className="text-sm text-indigo-900 leading-relaxed font-medium">
                      {entry.aiAnalysis.reflection}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {entry.aiAnalysis.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] rounded-full font-bold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-slate-400 italic mb-4">분석 결과가 없습니다.</p>
                <button 
                  onClick={onRetryAnalysis}
                  className="w-full py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                >
                  AI 분석 시작하기
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryView;
