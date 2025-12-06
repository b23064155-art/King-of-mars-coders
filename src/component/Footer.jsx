import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 mt-16 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Navigation</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white transition">
              <a href="/page1">Home</a>
            </li>
            <li className="hover:text-white transition">
              <a href="/page2">page2</a>
            </li>
            <li className="hover:text-white transition">
              <a href="page3">page3</a>
            </li>
            <li className="hover:text-white transition">
              <a href="/page4">page4</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
