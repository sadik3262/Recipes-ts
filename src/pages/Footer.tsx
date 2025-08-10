import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-4 mt-[8%] ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold">MyShop</h2>
          <p className="text-sm mt-2">
            All your favorite products in one place. Safe and fast delivery.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
            <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/sk.sadikhossan" aria-label="Facebook">
              <svg className="w-6 h-6 fill-white hover:fill-blue-500" viewBox="0 0 24 24">
                <path d="M22,12A10,10,0,1,0,10.86,21.87V14.89H8v-3H10.86V9.41c0-2.84,1.68-4.41,4.26-4.41a17.37,17.37,0,0,1,2.52.22V8.3H16.24c-1.24,0-1.63.77-1.63,1.56v1.9h2.78l-.44,3H14.61v6.98A10,10,0,0,0,22,12Z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg className="w-6 h-6 fill-white hover:fill-blue-400" viewBox="0 0 24 24">
                <path d="M22.46,6c-.77.35-1.6.59-2.46.7a4.28,4.28,0,0,0,1.88-2.36,8.59,8.59,0,0,1-2.72,1,4.28,4.28,0,0,0-7.29,3.9A12.14,12.14,0,0,1,3,4.79,4.27,4.27,0,0,0,4.38,10a4.22,4.22,0,0,1-1.94-.54v.06A4.28,4.28,0,0,0,6.21,14a4.28,4.28,0,0,1-1.93.07A4.29,4.29,0,0,0,7.85,17,8.61,8.61,0,0,1,2,18.57,12.14,12.14,0,0,0,8.29,20c7.55,0,11.68-6.26,11.68-11.68,0-.18,0-.36,0-.53A8.36,8.36,0,0,0,22.46,6Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <hr className="my-6 border-gray-700" />

      <div className="text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
