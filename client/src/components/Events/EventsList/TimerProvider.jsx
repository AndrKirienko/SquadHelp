import React, { createContext, useState, useEffect, useCallback } from 'react';
import { calculateTimers } from '../../../utils/calculateTimers';
import { updateNotification } from '../../../utils/updateNotification';

export const TimerContext = createContext(null);

export const TimerProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [timers, setTimers] = useState({});

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem('events')) || [];
    storedEvents.sort(
      (current, next) => new Date(current.datetime) - new Date(next.datetime)
    );
    setEvents(storedEvents);

    const timerInterval = setInterval(() => {
      updateTimers();
    }, 1000);

    return () => {
      clearInterval(timerInterval);
      clearAllData();
    };
  }, []);

  const clearAllData = useCallback(() => {
    localStorage.clear();
    setEvents([]);
    setTimers({});
  }, []);

  const updateTimers = useCallback(() => {
    setEvents(currentEvents => {
      const currentTimers = calculateTimers(currentEvents);
      const updatedEvents = updateNotification(currentEvents);
      localStorage.setItem('events', JSON.stringify(updatedEvents));
      setTimers(currentTimers);

      return updatedEvents;
    });
  }, []);

  const deleteEvent = useCallback(index => {
    setEvents(currentEvents => {
      const updatedEvents = currentEvents.filter((_, i) => i !== index);
      localStorage.setItem('events', JSON.stringify(updatedEvents));
      return updatedEvents;
    });
  }, []);

  const clearNotification = useCallback(index => {
    setEvents(currentEvents => {
      const updatedEvents = currentEvents.map((event, i) =>
        i === index ? { ...event, notificationAlerts: false } : event
      );
      localStorage.setItem('events', JSON.stringify(updatedEvents));

      return updatedEvents;
    });
  }, []);

  return (
    <TimerContext.Provider
      value={{
        timers,
        events,
        deleteEvent,
        clearNotification,
        clearAllData,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};
