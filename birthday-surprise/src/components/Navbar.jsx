
import { Heart, Images, Mail, Cake } from "lucide-react";

const navItems = [
  { label: "Home", id: "home", icon: Heart },
  { label: "Memories", id: "memories", icon: Images },
  { label: "My Letter", id: "letter", icon: Mail },
  { label: "Cake", id: "cake", icon: Cake },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-brand">
        A Little Piece of Us ♡
      </a>

      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <a key={item.id} href={`#${item.id}`}>
              <Icon size={16} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;
