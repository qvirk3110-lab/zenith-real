import React, { useState, useEffect } from 'react';
import { useSettings } from '../../hooks/useSettings';

const DigitalClock: React.FC = () => {
    const [time, setTime] = useState(new Date());
    const { settings } = useSettings();

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formatTime = () => {
        return time.toLocaleTimeString([], {
            hour12: !settings.show24HourTime,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    }
    
    const formatDate = () => {
        return time.toLocaleDateString([], {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
            <div className="text-5xl font-bold text-white tracking-tighter">
                {formatTime()}
            </div>
            <p className="text-md text-gray-400">
                {formatDate()}
            </p>
        </div>
    );
};

export default DigitalClock;