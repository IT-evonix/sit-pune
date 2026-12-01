"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

import {
  cautionPopupData,
  admissionPopupData,
} from "@/data/popupData";

type PopupType = "caution" | "admission";
type ActivePopup = {
  type: PopupType;
  source: "initial" | "header";
} | null;

interface PopupContextType {
  openAdmissionPopup: () => void;
}

const PopupContext = createContext<PopupContextType | null>(null);

export const useWebsitePopups = () => {
  const context = useContext(PopupContext);

  if (!context) {
    throw new Error(
      "useWebsitePopups must be used inside WebsitePopups"
    );
  }

  return context;
};

export default function WebsitePopups({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [activePopup, setActivePopup] = useState<ActivePopup>(null);
  const skipInitialPopup = useRef(false);

  const handleClosePopup = useCallback(() => {
    setActivePopup((currentPopup) =>
      currentPopup?.type === "caution"
        ? { type: "admission", source: currentPopup.source }
        : null,
    );
  }, []);

  const openAdmissionPopup = useCallback(() => {
    skipInitialPopup.current = true;
    setActivePopup({ type: "admission", source: "header" });
  }, []);

  const showActivePopup = Boolean(
    activePopup &&
      (activePopup.source === "header" ||
        pathname === "/"),
  );

  useEffect(() => {
    if (pathname && pathname !== "/") {
      skipInitialPopup.current = true;
      // Route changes must clear an automatic popup before rendering the inner page.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActivePopup(null);
    }
  }, [pathname]);

  useEffect(() => {
    if (window.location.pathname !== "/") return;

    let cancelled = false;
    let loadDelay: number | undefined;
    let idleCallback: number | undefined;

    const showInitialPopup = () => {
      if (cancelled || skipInitialPopup.current) return;

      setActivePopup((currentPopup) =>
        currentPopup ?? { type: "caution", source: "initial" },
      );
    };

    const scheduleWhenIdle = () => {
      loadDelay = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") {
          idleCallback = window.requestIdleCallback(showInitialPopup, {
            timeout: 2000,
          });
        } else {
          showInitialPopup();
        }
      }, 1200);
    };

    if (document.readyState === "complete") {
      scheduleWhenIdle();
    } else {
      window.addEventListener("load", scheduleWhenIdle, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleWhenIdle);

      if (loadDelay !== undefined) {
        window.clearTimeout(loadDelay);
      }

      if (idleCallback !== undefined) {
        window.cancelIdleCallback(idleCallback);
      }
    };
  }, []);

  // Handle popup close, ESC key and body scroll
  useEffect(() => {
    if (!showActivePopup) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClosePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [showActivePopup, handleClosePopup]);

  return (
    <PopupContext.Provider value={{ openAdmissionPopup }}>
      {children}

      {showActivePopup && activePopup && (
        <div
          className="website-popup-overlay"
          onClick={handleClosePopup}
        >
          <div
            className={`website-popup-box ${
              activePopup.type === "caution"
                ? "caution-popup"
                : "admission-popup"
            }`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="website-popup-title"
          >
            {/* Close Button */}
            <button
              type="button"
              className="website-popup-close"
              onClick={handleClosePopup}
              aria-label="Close popup"
            >
              &times;
            </button>

            {/* Popup Content */}
            <div className="website-popup-content">
              <div id="website-popup-title" className="heading">
                {activePopup.type === "caution"
                  ? cautionPopupData.title
                  : admissionPopupData.title}
              </div>

              {activePopup.type === "caution" ? (
                <div className="website-popup-description">
                  {cautionPopupData.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <p className="text-end">
                    <strong>By Order</strong>
                    <br />
                    <strong>Registrar</strong>
                  </p>
                </div>
              ) : (
                <table className="student_project_table">
                  <thead>
                    <tr>
                      <th>Program</th>
                      <th>Registration Link (URL)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admissionPopupData.rows.map((row) => (
                      <tr key={row.program}>
                        <td>{row.program}</td>
                        <td>
                          <a
                            href={row.link}
                            target={"target" in row ? row.target : undefined}
                            rel={"target" in row && row.target === "_blank" ? "noopener noreferrer" : undefined}
                          >
                            <strong>{row.linkText}</strong>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </PopupContext.Provider>
  );
}
