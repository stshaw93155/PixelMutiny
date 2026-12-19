'use client';

import { useEffect, useState } from 'react';

export default function LiveClock({ prefix = 'Gurugram, IST' }) {
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(str);
      } catch {
        setTime('--:--');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span>
      {prefix} {time}
    </span>
  );
}
