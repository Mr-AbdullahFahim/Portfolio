"use client";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";

const ToastContext = createContext({ toast: () => {} });
export const useToast = () => useContext(ToastContext);

const styles = {
  success: { icon: "circleCheck", color: "text-ok" },
  error: { icon: "circleXmark", color: "text-signal" },
  info: { icon: "check", color: "text-saffron" },
};

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const idRef = useRef(0);

  const toast = useCallback((message, type = "info", ms = 3600) => {
    const id = ++idRef.current;
    setItems((prev) => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), ms);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex flex-col items-center gap-2 px-4"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {items.map((t) => {
            const s = styles[t.type] || styles.info;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="pointer-events-auto flex items-center gap-3 rounded-md border border-line/10 bg-panel/90 py-2.5 pl-4 pr-5 text-sm shadow-2xl shadow-black/40 backdrop-blur-xl"
              >
                <Icon name={s.icon} className={`text-base ${s.color}`} />
                <span>{t.message}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
