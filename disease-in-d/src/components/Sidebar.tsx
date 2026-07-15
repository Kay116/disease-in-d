import {
  BookOpen,
  Box,
  BrainCircuit,
  Dna,
  FlaskConical,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    icon: Dna,
    label: "Explore",
  },
  {
    icon: FlaskConical,
    label: "Analyze",
  },
  {
    icon: Box,
    label: "3D Structure",
  },
  {
    icon: BookOpen,
    label: "Learn",
  },
  {
    icon: BrainCircuit,
    label: "AI Guide",
  },
  {
    icon: Settings,
    label: "Settings",
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand" aria-label="Disease in D Minor">
        ♫
      </div>

      <nav className="sidebar-menu" aria-label="Main navigation">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.label}
              className={`sidebar-item ${index === 0 ? "active" : ""}`}
            >
              <span className="sidebar-icon">
                <Icon size={21} strokeWidth={1.8} />
              </span>

              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button type="button" className="upgrade-button">
        ◇ Upgrade
      </button>
    </aside>
  );
}