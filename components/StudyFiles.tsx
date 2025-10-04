import React, { useState } from 'react';
import { User, Lecture } from '../types';
import { ArrowUturnLeftIcon, BookOpenIcon, FolderIcon, DocumentTextIcon, TrashIcon } from './icons';
import { INTENSIVE_CARE_LECTURES } from '../constants';

interface StudyFilesProps {
  user: User;
  onBack: () => void;
}

const ActionCard: React.FC<{ children: React.ReactNode, onClick?: () => void }> = ({ children, onClick }) => (
    <div 
      onClick={onClick} 
      className="group relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer text-center transition-all duration-300 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
    >
      {children}
    </div>
);

const BackButton: React.FC<{ onClick: () => void, text: string }> = ({ onClick, text }) => (
    <button onClick={onClick} className="flex self-start items-center gap-2 mb-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-full hover:border-cyan-500/50 hover:-translate-y-0.5 transition-transform duration-300 font-semibold text-slate-700 dark:text-slate-200">
        <ArrowUturnLeftIcon className="w-5 h-5"/>
        <span>{text}</span>
    </button>
);

const MinisterialSubjects: React.FC<{ onBack: () => void, user: User }> = ({ onBack, user }) => {
    const [view, setView] = useState<'main' | 'intensive' | 'anesthesia'>('main');

    const [lectures, setLectures] = useState(INTENSIVE_CARE_LECTURES);

    const deleteLecture = (id: number) => {
        setLectures(lectures.filter(l => l.id !== id));
    };

    if (view === 'intensive') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات العناية المركزة</h2>
                <div className="space-y-3">
                    {lectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    return (
        <div className="animate-fade-in p-4 md:p-8">
            <BackButton onClick={onBack} text="رجوع للقائمة الرئيسية" />
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">المواد الوزارية</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ActionCard onClick={() => setView('intensive')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">العناية المركزة</h3>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">{lectures.length} محاضرات</p>
                    </div>
                </ActionCard>
                <ActionCard>
                     <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">أسس التخدير</h3>
                         <p className="text-slate-500 dark:text-slate-400 mt-1">فارغ حالياً</p>
                    </div>
                </ActionCard>
            </div>
        </div>
    );
};

const SURGERY_LECTURES: Lecture[] = [
  { id: 1, title: 'الجراحة - المحاضرة الأولى', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:386b3c0f-5e4d-4df6-b9b8-dcc2647c8e22' },
  { id: 2, title: 'الجراحة - المحاضرة الثانية', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:d8470347-b443-488f-b556-d36666a8c4fb' },
];

const ANESTHESIA_PRINCIPLES_LECTURES: Lecture[] = [
  { id: 1, title: 'المحاضرة الاولى اسس تخدير', url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:d8470347-b443-488f-b556-d36666a8c4fb' },
];

const NonMinisterialSubjects: React.FC<{ onBack: () => void, user: User }> = ({ onBack, user }) => {
    const [view, setView] = useState<'main' | 'surgery' | 'anesthesia_principles'>('main');
    const [surgeryLectures, setSurgeryLectures] = useState(SURGERY_LECTURES);
    const [anesthesiaLectures, setAnesthesiaLectures] = useState(ANESTHESIA_PRINCIPLES_LECTURES);

    const deleteSurgeryLecture = (id: number) => {
        setSurgeryLectures(surgeryLectures.filter(l => l.id !== id));
    };

    const deleteAnesthesiaLecture = (id: number) => {
        setAnesthesiaLectures(anesthesiaLectures.filter(l => l.id !== id));
    };

    if (view === 'surgery') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد غير الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات الجراحة</h2>
                <div className="space-y-3">
                    {surgeryLectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteSurgeryLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    if (view === 'anesthesia_principles') {
        return (
             <div className="animate-fade-in p-4 md:p-8">
                <BackButton onClick={() => setView('main')} text="رجوع للمواد غير الوزارية" />
                <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">محاضرات أسس التخدير</h2>
                <div className="space-y-3">
                    {anesthesiaLectures.map(lecture => (
                        <div key={lecture.id} className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                             <a href={lecture.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 hover:underline">
                                <DocumentTextIcon className="w-6 h-6 text-cyan-500" />
                                <span className="font-semibold">{lecture.title}</span>
                            </a>
                            {user.isAdmin && <button onClick={() => deleteAnesthesiaLecture(lecture.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition"><TrashIcon className="w-5 h-5"/></button>}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const subjects = [
        { name: 'ارشاد نفسي', lectures: [] },
        { name: 'الجراحة', lectures: surgeryLectures, view: 'surgery' as const },
        { name: 'أجهزة تخدير', lectures: [] },
        { name: 'الباطنية', lectures: [] },
        { name: 'أسس تخدير', lectures: anesthesiaLectures, view: 'anesthesia_principles' as const },
    ];

    return (
        <div className="animate-fade-in p-4 md:p-8">
            <BackButton onClick={onBack} text="رجوع للقائمة الرئيسية" />
            <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">المواد غير الوزارية</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {subjects.map(subject => (
                    <ActionCard key={subject.name} onClick={subject.view ? () => setView(subject.view) : undefined}>
                        <div className="flex flex-col items-center text-center">
                            <FolderIcon className="w-16 h-16 text-cyan-500 mb-4"/>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{subject.name}</h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">
                                {subject.lectures.length > 0 ? `${subject.lectures.length} محاضرات` : 'فارغ حالياً'}
                            </p>
                        </div>
                    </ActionCard>
                ))}
            </div>
        </div>
    );
};


const StudyFiles: React.FC<StudyFilesProps> = ({ user, onBack }) => {
    const [view, setView] = useState<'main' | 'ministerial' | 'non-ministerial'>('main');

    if (view === 'ministerial') {
        return <MinisterialSubjects onBack={() => setView('main')} user={user} />;
    }
    if (view === 'non-ministerial') {
        return <NonMinisterialSubjects onBack={() => setView('main')} user={user} />;
    }
    
    return (
        <div className="p-4 md:p-8 animate-fade-in pb-24">
            <div className="flex items-center gap-4 mb-8">
                 <BookOpenIcon className="w-10 h-10 text-cyan-500" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">الملفات الدراسية</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ActionCard onClick={() => setView('ministerial')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-20 h-20 text-cyan-500 mb-4"/>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">المواد الوزارية</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">المواد الأساسية والمهمة</p>
                    </div>
                </ActionCard>
                <ActionCard onClick={() => setView('non-ministerial')}>
                    <div className="flex flex-col items-center text-center">
                        <FolderIcon className="w-20 h-20 text-cyan-500 mb-4"/>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">المواد غير الوزارية</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">المواد المكملة للخطة الدراسية</p>
                    </div>
                </ActionCard>
            </div>
            <button
                onClick={onBack}
                aria-label="رجوع"
                className="fixed bottom-6 left-6 z-20 bg-cyan-500 hover:bg-cyan-600 text-slate-950 w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:shadow-xl transform hover:scale-110 active:scale-100 transition-all duration-300"
            >
                <ArrowUturnLeftIcon className="w-8 h-8" />
            </button>
        </div>
    );
};

export default StudyFiles;