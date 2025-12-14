import { useState } from "react";

const ViewToggle = ({ children }) => {
  const [view, setView] = useState("desktop");

  return (
    <>
      <div className="view-toggle-bar">
        <button
          className={view === "desktop" ? "active" : ""}
          onClick={() => setView("desktop")}
        >
          🖥 Desktop
        </button>

        <button
          className={view === "mobile" ? "active" : ""}
          onClick={() => setView("mobile")}
        >
          📱 Mobile
        </button>
      </div>

      <div className={`view-wrapper ${view}`}>
        {children}
      </div>
    </>
  );
};

export default ViewToggle;
