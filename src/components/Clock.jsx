import { useState, useEffect } from 'react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(time);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(time);

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
      <span className="font-mono text-sm md:text-base font-medium text-blue-400 tracking-wider">
        {formattedTime}
      </span>
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
        <span>{formattedDate}</span>
      </div>
    </div>
  );
};

export default Clock;
