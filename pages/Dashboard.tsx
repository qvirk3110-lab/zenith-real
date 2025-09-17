import React, { useState } from 'react';
import Header from '../components/core/Header';
import Sidebar from '../components/core/Sidebar';
import SettingsPage from './SettingsPage';
import DashboardHomePage from './DashboardHomePage';
import PomodoroPage from './PomodoroPage';
import HistoryPage from './HistoryPage';

export type Page = 'Dashboard' | 'Pomodoro' | 'History' | 'Settings';

const Dashboard: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('Dashboard');
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [pomodoroTaskId, setPomodoroTaskId] = useState<string | null>(null);

    const handleStartPomodoro = (taskId: string) => {
        setPomodoroTaskId(taskId);
        setActivePage('Pomodoro');
    };

    const renderPage = () => {
        switch (activePage) {
            case 'Dashboard':
                return <DashboardHomePage onStartPomodoro={handleStartPomodoro} />;
            case 'Pomodoro':
                return <PomodoroPage initialTaskId={pomodoroTaskId} />;
            case 'History':
                return <HistoryPage />;
            case 'Settings':
                return <SettingsPage onBack={() => setActivePage('Dashboard')} />;
            default:
                return <DashboardHomePage onStartPomodoro={handleStartPomodoro} />;
        }
    }

    return (
        <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
            <Sidebar activePage={activePage} setActivePage={setActivePage} isOpen={isSidebarOpen} setOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 overflow-y-auto">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;