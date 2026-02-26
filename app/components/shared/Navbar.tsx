import React from 'react';

const Navbar = () => {
  return (
    <nav className="w-full bg-white py-4 px-6 md:px-12 flex items-center justify-between font-sans">
      {/* Logo Section */}
      <div className="flex items-center">
        <span className="text-[#E44414] text-xl font-bold">
          জয় শ্রী রাম
        </span>
      </div>

      {/* Navigation Links and CTA */}
      <div className="flex items-center gap-6">
        <ul className="hidden md:flex items-center gap-6 text-gray-800 text-sm font-medium">
          <li className="cursor-pointer hover:text-[#E44414] transition-colors">
            অনুষ্ঠানসূচী
          </li>
          <li className="cursor-pointer hover:text-[#E44414] transition-colors">
            লিফলেট
          </li>
          <li className="cursor-pointer hover:text-[#E44414] transition-colors">
            সদস্য তালিকা
          </li>
          <li className="cursor-pointer hover:text-[#E44414] transition-colors">
            ডেভেলপার হোয়াটসঅ্যাপ
          </li>
        </ul>

        {/* Orange CTA Button */}
        <button className="bg-[#FF5C00] text-white px-6 py-2 rounded-full text-sm font-bold shadow-md hover:bg-[#e65200] transition-all">
          যোগাযোগ
        </button>
      </div>
    </nav>
  );
};

export default Navbar;