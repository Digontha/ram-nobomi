import Image from "next/image";
import bimg from "@/app/asset/ram.webp";

const Banner = () => {
  return (
    <section className="relative w-full min-h-[85vh] bg-white overflow-hidden flex flex-col md:flex-row items-center px-6 md:px-20 py-12">
      
      {/* Main Background Gradients: 
          ছবির মতো বাম দিকে হালকা গোলাপি/অরেঞ্জ আভা এবং ডান দিকে ছবির পেছনে গ্লো 
      */}
      
      {/* Left side soft glow */}
      <div className="absolute -left-[10%] top-[20%] w-[500px] h-[500px] bg-[#FFF5F0] rounded-full blur-[100px] opacity-70 -z-10" />
      
      {/* Right side intense glow (behind the image) */}
      <div className="absolute right-[5%] top-[10%] w-[600px] h-[600px] bg-[#FFE8DB] rounded-full blur-[120px] opacity-60 -z-10" />

      {/* Left Content Side */}
      <div className="flex-1 z-10 text-left">
        {/* Small Tagline */}
        <div className="inline-block px-4 py-1 mb-6 border border-[#FDE6D7] bg-[#FFF7F2] rounded-md">
          <p className="text-[#8B4513] text-sm font-semibold">
            উৎসব অঙ্গন: শ্রীশ্রী লোকনাথ সেবাশ্রম, মৈয়ারপুর, মৌলভীবাজার।
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
          <span className="text-[#1A202C]">শ্রী রাম নবমী ও</span> <br />
          <span className="text-[#FF4D00]">হনুমান জয়ন্তী মহোৎসব</span>
        </h1>

        {/* Description Paragraph */}
        <p className="text-[#4A5568] max-w-lg text-lg mb-10 leading-relaxed font-medium">
          মর্যাদা পুরুষোত্তম ভগবান শ্রীরামচন্দ্র এবং পবনপুত্র হনুমানজীর আবির্ভাব
          তিথি উপলক্ষে আয়োজিত এই পূর্ণ মহোৎসবে আপনারা সবান্ধব আমন্ত্রিত।
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 items-center">
          {/* Button Gradient changed to match exact color */}
          <button className="bg-gradient-to-r from-[#FF5C00] to-[#FF2E00] text-white px-10 py-3.5 rounded-full font-bold shadow-lg shadow-orange-200 hover:brightness-110 transition-all">
            সময়সূচী দেখুন
          </button>
          
          <button className="border border-[#FDE6D7] bg-white text-[#FF4D00] px-10 py-3.5 rounded-full font-bold shadow-sm hover:bg-orange-50 transition-colors">
            লিফলেট দেখুন
          </button>
        </div>
      </div>

      {/* Right Image Side */}
      <div className="flex-1 relative flex justify-center items-center mt-12 md:mt-0">
        {/* Immediate glow behind the character image */}
        <div className="absolute w-[450px] h-[450px] bg-orange-100 rounded-full blur-[80px] opacity-50" />

        <Image
          src={bimg}
          alt="Lord Ram and Hanuman"
          className="relative z-10 w-full max-w-[600px] object-contain"
          width={1000}
          height={1000}
          priority
        />
      </div>
    </section>
  );
};

export default Banner;