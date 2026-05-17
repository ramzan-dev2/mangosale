'use client';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-dark px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-accent transition">Features</a></li>
              <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
              <li><a href="#" className="hover:text-accent transition">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-accent transition">About</a></li>
              <li><a href="#" className="hover:text-accent transition">Blog</a></li>
              <li><a href="#" className="hover:text-accent transition">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-accent transition">Documentation</a></li>
              <li><a href="#" className="hover:text-accent transition">Community</a></li>
              <li><a href="#" className="hover:text-accent transition">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-accent transition">Privacy</a></li>
              <li><a href="#" className="hover:text-accent transition">Terms</a></li>
              <li><a href="#" className="hover:text-accent transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; 2024 Mango Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
