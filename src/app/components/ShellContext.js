"use client";
import { createContext, useContext } from "react";

// ready: true once the intro/preloader has lifted (hero entrance waits for it)
// openPalette: opens the Ctrl/Cmd+K command palette
export const ShellContext = createContext({ ready: true, openPalette: () => {} });
export const useShell = () => useContext(ShellContext);
