import React, { createContext, useContext, useState } from "react";

interface PresentationContextValue {
  paused: boolean;
  togglePaused: () => void;
  setPaused: (v: boolean) => void;
}

const PresentationContext = createContext<PresentationContextValue | null>(
  null,
);

export const PresentationProvider: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const [paused, setPausedState] = useState(false);

  const togglePaused = () =>
    setPausedState((p) => {
      const next = !p;
      // debug log
      // eslint-disable-next-line no-console
      console.log("Presentation toggle ->", next);
      return next;
    });

  const setPaused = (v: boolean) => {
    // eslint-disable-next-line no-console
    console.log("Presentation setPaused ->", v);
    setPausedState(v);
  };

  // expose for quick debugging in dev in browser console
  React.useEffect(() => {
    try {
      // @ts-ignore
      (window as any).__presentation = { paused, setPaused };
    } catch (e) {}
  }, [paused]);

  return (
    <PresentationContext.Provider value={{ paused, togglePaused, setPaused }}>
      {children}
    </PresentationContext.Provider>
  );
};

export const usePresentation = () => {
  const ctx = useContext(PresentationContext);
  if (!ctx) {
    throw new Error("usePresentation must be used inside PresentationProvider");
  }
  return ctx;
};

export default PresentationContext;
