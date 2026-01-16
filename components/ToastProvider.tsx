'use client';

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import styles from './ToastProvider.module.scss';

type ToastVariant = 'success' | 'error' | 'info';

interface ToastMessage {
    id: string;
    title: string;
    description?: string;
    variant: ToastVariant;
}

interface ToastContextValue {
    showToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const iconMap: Record<ToastVariant, string> = {
    success: 'OK',
    error: '!',
    info: 'i',
};

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const removeToast = useCallback((id: string) => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);

    const showToast = useCallback(
        ({ title, description, variant }: Omit<ToastMessage, 'id'>) => {
            const id = typeof crypto !== 'undefined' && crypto.randomUUID
                ? crypto.randomUUID()
                : Math.random().toString(36).slice(2);

            setToasts((current) => [...current, { id, title, description, variant }]);

            setTimeout(() => removeToast(id), 4500);
        },
        [removeToast],
    );

    const value = useMemo(() => ({ showToast }), [showToast]);

    return (
        <ToastContext.Provider value={value}>
            {children}

            <div className="toast-container" aria-live="assertive" aria-atomic="true">
                {toasts.map((toast) => (
                    <div key={toast.id} className={`${styles.toast} ${styles[toast.variant]}`}>
                        <div className={styles.content}>
                            <span className={styles.icon} aria-hidden="true">
                                {iconMap[toast.variant]}
                            </span>
                            <div>
                                <p className={styles.title}>{toast.title}</p>
                                {toast.description && (
                                    <p className={styles.message}>{toast.description}</p>
                                )}
                            </div>
                            <div className={styles.actions}>
                                <button
                                    type="button"
                                    className={styles.dismissButton}
                                    onClick={() => removeToast(toast.id)}
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }

    return context;
}
