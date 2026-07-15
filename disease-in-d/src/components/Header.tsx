import { Bot, Moon, Search } from "lucide-react";

export function Header() {
  return (
    <header className="top-header">
      <div className="brand">
        <div className="brand-icon">♫</div>

        <div>
          <h1>Disease in D Minor</h1>
          <p>Hear how mutations change life</p>
        </div>
      </div>

      <label className="search-box">
        <Search size={17} />

        <input
          type="search"
          placeholder="Search diseases, genes, or proteins..."
        />
      </label>

      <div className="header-actions">
        <button type="button" className="ai-button">
          <Bot size={17} />
          Ask AI
        </button>

        <button
          type="button"
          className="circle-button"
          aria-label="Change theme"
        >
          <Moon size={18} />
        </button>

        <div className="profile-avatar" aria-label="User profile">
          EK
        </div>
      </div>
    </header>
  );
}