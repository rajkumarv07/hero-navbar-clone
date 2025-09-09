import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-md text-white px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <h1 className="text-2xl font-bold">Leo9</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-lg">
        <li className="hover:text-yellow-400 cursor-pointer">Home</li>
        <li className="hover:text-yellow-400 cursor-pointer">Services</li>
        <li className="hover:text-yellow-400 cursor-pointer">Work</li>
        <li className="hover:text-yellow-400 cursor-pointer">About</li>
        <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
      </ul>

      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setOpen(!open)}>
        {open ? <X size={28}/> : <Menu size={28}/>}
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-16 right-6 bg-black/80 rounded-lg shadow-lg p-6 md:hidden">
          <ul className="flex flex-col gap-4">
            <li>Home</li>
            <li>Services</li>
            <li>Work</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
}
