'use client';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold mb-4 text-yellow-600">Product</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-yellow-600 transition">Features</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Pricing</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-yellow-600">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-yellow-600 transition">About</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Blog</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-yellow-600">Resources</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-yellow-600 transition">Documentation</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Community</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-yellow-600">Legal</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-yellow-600 transition">Privacy</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Terms</a></li>
              <li><a href="#" className="hover:text-yellow-600 transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
          <p>&copy; 2024 From Orchard to Inbox. All rights reserved. 🥭</p>
        </div>
      </div>
    </footer>
  );
}
