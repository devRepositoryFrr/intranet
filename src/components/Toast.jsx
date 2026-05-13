import React, { useEffect, useState, useCallback } from 'react';
import '../assets/css/toast.css';

const ICONS = {
    success: '✓',
    error: '!',
    warn: '!',
    info: 'i',
};

const TITLES = {
    success: 'Listo',
    error: 'Error',
    warn: 'Atención',
    info: 'Aviso',
};

let counter = 0;
let pushToast = null;

export function notify(message, type = 'info', options = {}) {
    if (pushToast) {
        pushToast({ message, type, ...options });
    }
}

export default function ToastContainer({ duration = 4000 }) {
    const [toasts, setToasts] = useState([]);

    const remove = useCallback((id) => {
        setToasts(prev => prev.map(t => t.id === id ? { ...t, leaving: true } : t));
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 250);
    }, []);

    useEffect(() => {
        pushToast = (toast) => {
            const id = ++counter;
            const next = { id, leaving: false, ...toast };
            setToasts(prev => [...prev, next]);
            setTimeout(() => remove(id), toast.duration || duration);
        };
        return () => { pushToast = null; };
    }, [duration, remove]);

    if (toasts.length === 0) return null;

    return (
        <div className="toast-container" role="status" aria-live="polite">
            {toasts.map(t => (
                <div key={t.id} className={`toast toast-${t.type} ${t.leaving ? 'toast-out' : ''}`}>
                    <span className="toast-icon">{ICONS[t.type] || 'i'}</span>
                    <div className="toast-body">
                        <div className="toast-title">{t.title || TITLES[t.type] || 'Aviso'}</div>
                        <div className="toast-message">{t.message}</div>
                    </div>
                    <button
                        className="toast-close"
                        aria-label="Cerrar"
                        onClick={() => remove(t.id)}
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
    );
}
