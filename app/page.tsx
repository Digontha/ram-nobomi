/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import { useState } from "react";
import Head from "next/head";
import {
  AlertTriangle,
  ArrowDownToLine,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Heart,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import bimg from "@/app/asset/ram.webp";
// Responsive container width for all devices
const CONTAINER_WIDTH = "max-w-6xl mx-auto px-4 lg:px-0";

// === PDF Drive Links ===
const driveFileId = "17Sklp837Aml06mRURCYBPeyoGiz7AqFF";
const previewUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;
const downloadUrl = `https://drive.google.com/uc?export=download&id=${driveFileId}`;
const viewUrl = `https://drive.google.com/file/d/${driveFileId}/view`;

// === Real Data Extracted from PDF ===
const festivalLocation =
  "উৎসব অঙ্গন: শ্রীশ্রী লোকনাথ সেবাশ্রম, সৈয়ারপুর, মৌলভীবাজার।";

const ramNavamiSchedule = [
  {
    date: "১১ চৈত্র ১৪৩২ বঙ্গাব্দ (২৬ মার্চ ২০২৬), বৃহস্পতিবার",
    events: [
      "সকাল ১০:৩০ ঘটিকায়: চিত্রাঙ্কন প্রতিযোগিতা",
      "বিকাল ০৫:০০ ঘটিকায়: প্রতিমা আনয়ন",
    ],
  },
  {
    date: "১২ চৈত্র ১৪৩২ বঙ্গাব্দ (২৭ মার্চ ২০২৬), শুক্রবার",
    events: [
      "ভোর ০৫:০০ ঘটিকায়: মঙ্গলঘট স্থাপন",
      "সকাল ০৭:০০ ঘটিকায়: শ্রী রামচন্দ্রের পূজার্চ্চন",
      "সকাল ০৮:০০ ঘটিকায়: বিশ্বশান্তিকল্পে মহাযজ্ঞ (পুরোহিত: হরেরাম উপাধ্যায়, উত্তর প্রদেশ)",
      "সকাল ০৯:০০ ঘটিকায়: পুষ্পাঞ্জলি অর্পন",
      "সকাল ১১:০০ ঘটিকায়: পিতা-মাতার পূজা",
      "দুপুর ১২:৩০ ঘটিকায়: উপস্থিত বক্তব্য প্রতিযোগিতা",
      "দুপুর ০২:০০ ঘটিকায়: মহাপ্রসাদ বিতরণ",
      "বিকাল ০২:১০ ঘটিকায়: পুরস্কার বিতরণী",
      "বিকাল ০৩:০০ ঘটিকায়: শ্রীমদ্ভাগবত আলোচনা (শ্রীযুক্ত নিত্য গোপাল গোস্বামী)",
      "বিকাল ০৫:৩০ ঘটিকায়: সংগীতময় ভাগবত আলোচনা (আন্তর্জাতিক কৃষ্ণ অনুরাগী জাগ্রত যুব সংঘ)",
      "সন্ধ্যা ০৭:০০ ঘটিকায়: সন্ধ্যা আরতি",
      'রাত ০৮:৩০ ঘটিকায়: নৃত্যনাট্য "চিত্রাঙ্গদা" (আগমনী ড্যান্স প্রোডাকশন হাউস)',
    ],
  },
  {
    date: "১৩ চৈত্র ১৪৩২ বঙ্গাব্দ (২৮ মার্চ ২০২৬), শনিবার",
    events: ["বিকাল ২:০০ ঘটিকায়: প্রতিমা বিসর্জন"],
  },
];

const hanumanJayantiSchedule = [
  {
    date: "১৯ চৈত্র ১৪৩২ বঙ্গাব্দ (০২ এপ্রিল ২০২৬), বৃহস্পতিবার",
    events: [
      "ভোর ০৫:৩০ মিনিট: মঙ্গলঘট স্থাপন ও মঙ্গল আরতী",
      "সকাল ০৭:০০ ঘটিকায়: হনুমানজীর পূজার্চ্চনা",
      "সকাল ০৯:০০ ঘটিকায়: বিশ্বশান্তি কল্পে যজ্ঞানুষ্ঠান",
      "সকাল ১০:০০ ঘটিকায়: পুষ্পাঞ্জলী প্রদান",
      "দুপুর ১২:০০ ঘটিকায়: হনুমান চাল্লিশা পাঠ",
      "দুপুর ০১:০০ ঘটিকায়: শত কন্ঠে গীতা পাঠ",
      "দুপুর ০১:৩০ মিনিট: মহাপ্রসাদ বিতরণ",
      "বিকাল ০৩:৩০ মিনিট: শ্রীমদ্ভাগবত আলোচনা (শ্রীল প্রভুপাদ কৃষ্ণ দাস গোস্বামী)",
      "সন্ধ্যা ০৬:০০ ঘটিকায়: সমবেত প্রার্থনা ও সন্ধ্যা আরতী",
      "সন্ধ্যা ০৭:৩০ মিনিট: মঞ্চনাটক - জগাই মাধাই উদ্ধার (মৌলভীবাজার হিন্দু ছাত্র মহাসংঘ)",
      "রাত ০৯:০০ ঘটিকায়: সাংস্কৃতিক অনুষ্ঠান (মিতালী দাশ)",
    ],
  },
  {
    date: "২০ চৈত্র ১৪৩২ বঙ্গাব্দ (০৩ এপ্রিল ২০২৬), শুক্রবার",
    events: [
      "সকাল ০৯:০০ ঘটিকায়: প্রতিমা বিসর্জন",
      "সকাল ১০:০০ ঘটিকায়: অনুষ্ঠান সমাপন",
    ],
  },
];

const mainContacts = [
  {
    title: "রাম নবমী সভাপতি",
    name: "শ্রী রাজীব কৈরী",
    phone: "01784-879966",
  },
  {
    title: "সাংগঠনিক সম্পাদক",
    name: "শ্রী আদিত্য পাল",
    phone: "01709-240880",
  },
  {
    title: "রাম নবমী সম্পাদক",
    name: "শ্রী দিপলু পাল দীপ",
    phone: "01700-64868x",
  },
  {
    title: "হনুমান জয়ন্তী সভাপতি",
    name: "শ্রী রাজীব সুত্রধর",
    phone: "01682-201722",
  },
  {
    title: "হনুমান জয়ন্তী সাধারণ সম্পাদক",
    name: "শ্রী মঞ্জু সরকার",
    phone: "01716-800120",
  },
];

const committeeData = [
  {
    role: "উপদেষ্টা মণ্ডলী",
    names:
      "এড. নিত্য গোপাল গোস্বামী, এড. সুনীল কুমার দাশ, ডা: অরুণ দেব, স্বাগত কিশোর দাশ চৌধুরী, রিপন দে, সন্তোষ কান্তি দাশ, মহিতোষ দত্ত, শ্রীকান্ত চন্দ্র পাল শাওন, স্বরূপানন্দ রায়, প্রকৌ: অরুণ কুমার ভট্টাচার্য্য রতন, ডা: অঞ্জন ভৌমিক, ঝলক কান্তি পাল, রুপক মল্লিক, গৌরাপদ রায়, চন্দন রায়, অনাথ দেবরায়, রামানন্দ মল্লিক, সুদীপ দেব, পিপলু দাস, অলক পাল, প্রলয় বিশ্বাস, সুমন পাল, তপন পাল, পিয়াল পাল, প্রসেনজিত পাল টাংকু, বাপন পাল, গোকিন্দ মল্লিক, বাবুল দেব, ডা: অনন্ত কর্মকার, ডা: জ্যোতির্ময় চক্রবর্তী, বিপুল কৈরী, স্বপন চক্রবর্তী, বিমল পাল, নিখিল কর অপু, জগদীশ দাশ, লিটন চৌধুরী, প্রদীপ পাল, ঝলক ঘোষ, পবলু দত্ত, মিন্টু পাল, ডা: অসীম চৌধুরী, শ্যামলী সুত্রধর, সুরঞ্জিত কুমার মুক্তি, রামভজন গোয়ালা, সুদীপ কৈরী, দীপ কাশীনাথ।",
  },
  {
    role: "প্রবাসী উপদেষ্টা মণ্ডলী",
    names:
      "জুয়েল দাশ (স্পেন), কনক দাশ (ফ্রান্স), অনুপম দাশ (যুক্তরাজ্য), উজ্জ্বল দাশ, শুভ্র পাল, নিক্সন দে, তারা বাড়ৈ পূজা, অশোক সেন, رনি ধর, জয়রাম সরকার, দিপক দাশ, তুষার দাশ অসীম, জয়মনি সরকার, বিজয় বিশ্বাস সঞ্জু, তরুণ চন্দ্র নাথ, লিটন দেবনাথ, রিংকু দাশ, ঝলক শীল, কাজল চাষা, অলক পাল, অবিনাশ বিশ্বাস।",
  },
  { role: "সভাপতি", names: "রাজীব কৈরী" },
  {
    role: "সিনিয়র সহ-সভাপতি",
    names: "রাজীব সুত্রধর, মঞ্জু সরকার, রিপন মল্লিক, সুজন দাশ",
  },
  {
    role: "সহ-সভাপতি",
    names:
      "সুজন দাশ রাজ, কামন কৃষ্ণ দাশ, রাজেশ বৈদ্য, রনি সুত্রধর, জয়দ্বীপ চক্রবর্তী, শ্রীবাস সরকার, রাজদ্বীপ দেব সাগর, প্রনয় কৈরী, শেখর চন্দ্র দাস, গোবিন্দ বৈদ্য, অসীম কৈরী, বলিরাম রাজভর, গোপাল বাসফর",
  },
  { role: "সাধারণ সম্পাদক", names: "দিপলু পাল দীপ" },
  {
    role: "সহ সাধারণ সম্পাদক",
    names:
      "সুদীপ দেবনাথ, দেবজিৎ দাশ, হিমেল দত্ত, কৃষ্ণ মোহন দেব, অমিত দাশ অর্নব, পার্থ বিশ্বাস, দিপংকর দেবনাথ, অনন্ত রবি দাস, দূর্জয় বর্মন",
  },
  { role: "সাংগঠনিক সম্পাদক", names: "আদিত্য পাল" },
  {
    role: "সহ সাংগঠনিক সম্পাদক",
    names:
      "রুমন দেবনাথ, জয় দাশ দুর্জয়, দুর্জয় চন্দ, সুব্রত কৃষ্ণ দাস, রুহিত দত্ত তীর্থ, বল্লভ পাল, সাগর বৈদ্য, শোভন দেব, শিপন দাশ, অন্তর দেব, মিঠুন লোহার",
  },
  { role: "অর্থ সম্পাদক", names: "অংকন দাশ রাতুল" },
  {
    role: "সহ অর্থ সম্পাদক",
    names: "বিপ্র চন্দ, কৃষ্ণ দেব তুর্য্য, দেবাশীষ গোপ",
  },
  { role: "ধর্ম বিষয়ক সম্পাদক", names: "অমিত চক্রবর্তী" },
  { role: "সাংস্কৃতিক সম্পাদক", names: "চিন্ময় রায় চাঁদ" },
  { role: "সহ সাংস্কৃতিক সম্পাদক", names: "সাগর দাশ তুষার, প্রিয়া কৃষ্ণ দাস" },
  { role: "প্রচার সম্পাদক", names: "সরকার সাজীব" },
  {
    role: "সহ প্রচার সম্পাদক",
    names:
      "সাগর সরকার, অপু দাস, প্রিতম সেন, নয়ন দাশ, অয়ন দেব, রাহুল কৈরী, অংকন দেব শুভ, প্রান্ত দেবনাথ, শান্ত চন্দ্র শীল, অনিক বৈদ্য, অর্ক পাল, অমিত বৈদ্য, অংকন গোপ আবির, প্রকাশ ঘোষ, সাগর চন্দ্র ধর, প্রভাত সরকার, বিশ্বজিৎ সরকার, পলব দেব, জয়দ্বীপ পাল, সৈকত পাল, অভিনয় সরকার, মিলকন দাশ, সজীব, জীবন বৈদ্য, হরেন কুমী।",
  },
  { role: "সাজসজ্জা বি. সম্পাদক", names: "অমিয় দাশ" },
  {
    role: "সহ সাজসজ্জা সম্পাদক",
    names:
      "কাকন দাশ, অয়ন দাশ, সাগর মল্লিক, সুবীর দাশ, সজীব ভৌমিক, পাপ্পু দাশ, বিপ্রজিৎ বৈদ্য, চন্দন রবিদাস।",
  },
  { role: "আপ্যায়ন সম্পাদক", names: "প্রান্ত দত্ত" },
  {
    role: "দপ্তর সম্পাদক",
    names:
      "দিগন্ত দাশ, সানি সূত্রধর, রাহুল দেব, কিরণ কর্মকার, বিকাশ দাস, মলয় বিশ্বাস অন্তর, বিজিত ধর, লিটন বৈদ্য, মুছেন দাস, প্রথম বাসফর",
  },
  { role: "তথ্য ও প্রযুক্তি বি. সম্পাদক", names: "মৃন্ময় দেব মুগ্ধ" },
  {
    role: "সহ তথ্য ও প্রযুক্তি",
    names:
      "বিশাল সেন, প্রান্ত দেবনাথ, শ্রাবণ চন্দ, পুলক দেব, সাম্য দে, সানি দাশ, সজীব সেন",
  },
  {
    role: "মহিলা বিষয়ক সম্পাদিকা",
    names:
      "রত্নরেখা মঞ্জুরী রত্না, মনি রায়, মনিতা রানী সরকার, পূজা বিশ্বাস, মৌসুমী বিশ্বাস প্রিয়া, দিপা রানী নাথ, আঁখি সূত্রধর, সাগরিকা দাশ, সুপ্রিয়া রানী দাস, তুলি দাস, প্রীতি রানী নাথ, পূর্ণিমা বিশ্বাস, প্রিয়া সূত্রধর, কেয়া বিশ্বাস, কৌশল্যা বিশ্বাস কেয়া, পর্ণা দাশ, সুপ্রিয়া দত্ত, সৃষ্টি দত্ত, রিয়া দেব, তুলি রানী পাল, অরনী রায় ঐশী, সুইটি তালুকদার, জবা রানী সেন, ঐতি দে, সুমনা সরকার, কলি সূত্রধর, তমা রায়, তৃনা দেব, টুম্পা দেব।",
  },
  {
    role: "কার্যকরী সদস্য",
    names:
      "বিজয় সরকার, সাগর দাশ, শান্ত পাল, বিজয় দাশ, সুজিত মনি কর, কংকু দাশ, ধ্রুব দেব, সানি দেব, পিনাক দেব, প্রবীর দেব, শাওন দাশগুপ্ত, তৃপ্ত দেব, অপূর্ব দাশ, সৌরভ মল্লিক, পিংকু দেবনাথ, শ্যামল সরকার, করন দাশ, হৃদয় দাশ, প্রীতম দেবনাথ, সূর্য দেব, দীগন্ত ভট্টাচার্য, অজয় কর্মকার, চন্দন কর, বিলাশ বৈদ্য, জীবন দাশ রাজীব, অনিক দেব অর্ণব, শান্ত দাশ, পংকজ সরকার, লিবটু চন্দ রিশাভ, সমিক দে, পিংকু মল্লিক, অলক ঘোষ, প্রিতম দাস পাবেন, সন্দীপন দেব, প্রতীক নন্দী, মিটুন চন্দ, শ্রী জয় দাশ, দীপ দত্ত, এসএমপি সৌরভ মল্লিক, কৃষ্ণ কর্মকার, সুজন শীল, আকাশ পাল, রাতুল দাশ, উত্তম সরকার, চিন্ময় পাল, বিলাস বৈদ্য, শ্যামল দাস, বাবুল গোয়ালা, হীরামন কাহার, নীরব মোদক, পিংকু দেবনাথ।",
  },
];

export default function PerfectHinduFestivalPage() {
  const [activeTab, setActiveTab] = useState("ramNavami");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when clicking a link
  const closeMenu = () => setIsMobileMenuOpen(false);

  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text: string, id: any) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000); // 2 second por feedback remove hobe
  };

  return (
    <div className="bg-[#FAFAFA] text-slate-900 font-sans selection:bg-orange-500 selection:text-white scroll-smooth">
      <Head>
        <title>শ্রী রাম নবমী ও হনুমান জয়ন্তী মহোৎসব ২০২৬</title>
      </Head>

      {/* Advanced & Responsive Navbar */}
      <nav className="fixed w-full z-50 backdrop-blur-2xl bg-white/75 border-b border-orange-100/50">
        <div
          className={`${CONTAINER_WIDTH} flex justify-between items-center h-16 md:h-20`}
        >
          {/* Logo Area */}
          <a
            href="#"
            className="text-xl md:text-2xl cursor-pointer font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-red-600 flex items-center gap-1.5 md:gap-2"
          >
            <span className="text-2xl  "></span> জয় শ্রী রাম
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            <a
              href="#schedule"
              className="text-xs lg:text-sm font-bold text-slate-700 hover:text-orange-600 transition-colors"
            >
              অনুষ্ঠানসূচী
            </a>
            <a
              href="#pdf-viewer"
              className="text-xs lg:text-sm font-bold text-slate-700 hover:text-orange-600 transition-colors"
            >
              লিফলেট
            </a>
            <a
              href="#committee"
              className="text-xs lg:text-sm font-bold text-slate-700 hover:text-orange-600 transition-colors"
            >
              সদস্য তালিকা
            </a>
            <a
              href="https://wa.link/k2pk11"
              onClick={closeMenu}
              className="text-xs lg:text-sm font-bold text-slate-700 hover:text-orange-600 transition-colors"
            >
              ডেভেলপার হোয়াটস্যাপ
            </a>
            <a
              href="#contact"
              className="px-5 py-2 lg:px-6 lg:py-2.5 rounded-full text-white text-xs lg:text-sm font-bold bg-orange-600 hover:bg-orange-700 transition-colors"
            >
              যোগাযোগ
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-orange-600 hover:bg-orange-50 p-2 rounded-full transition-colors focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-orange-100 flex flex-col px-4 py-6 gap-4">
            <a
              href="#schedule"
              onClick={closeMenu}
              className="text-base font-bold text-slate-700 hover:text-orange-600 border-b border-slate-100 pb-3 transition-colors"
            >
              অনুষ্ঠানসূচী
            </a>
            <a
              href="#pdf-viewer"
              onClick={closeMenu}
              className="text-base font-bold text-slate-700 hover:text-orange-600 border-b border-slate-100 pb-3 transition-colors"
            >
              লিফলেট
            </a>
            <a
              href="#committee"
              onClick={closeMenu}
              className="text-base font-bold text-slate-700 hover:text-orange-600 border-b border-slate-100 pb-3 transition-colors"
            >
              সদস্য তালিকা
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="text-base font-bold text-slate-700 hover:text-orange-600 pb-2 transition-colors"
            >
              যোগাযোগ
            </a>
            <a
              href="https://wa.link/k2pk11"
              onClick={closeMenu}
              className="text-base font-bold text-slate-700 hover:text-orange-600 pb-2 transition-colors"
            >
              ডেভেলপার হোয়াটস্যাপ
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section with 3D Image */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 min-h-[calc(100vh-10px)] overflow-hidden flex flex-col justify-center">
        {/* Abstract Backgrounds */}
        <div className="absolute top-10 right-10 md:top-20 md:right-20 w-56 h-56 md:w-72 md:h-72 bg-orange-300/20 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute bottom-5 left-10 md:bottom-10 md:left-20 w-72 h-72 md:w-96 md:h-96 bg-red-300/20 rounded-full blur-3xl mix-blend-multiply"></div>

        <div className={`${CONTAINER_WIDTH} relative z-10`}>
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10 sm:gap-28">
            {/* Left Side: Text Content */}
            <div className="w-full lg:w-[55%] text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 md:gap-2 px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-orange-200 bg-orange-50 text-orange-800 text-[10px] md:text-xs font-bold tracking-widest mb-6 md:mb-8">
                {festivalLocation}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-black tracking-tight text-slate-900 mb-4 md:mb-6 leading-[1.15]">
                শ্রী রাম নবমী ও <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                  হনুমান জয়ন্তী মহোৎসব
                </span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-8 md:mb-10 font-medium leading-relaxed max-w-lg mx-auto lg:mx-0">
                মর্যাদা পুরুষোত্তম ভগবান শ্রীরামচন্দ্র এবং পবনপুত্র হনুমানজীর
                আবির্ভাব তিথি উপলক্ষে আয়োজিত এই পূণ্য মহোৎসবে আপনারা সবান্ধব
                আমন্ত্রিত।
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
                <a
                  href="#schedule"
                  className="px-6 py-3 md:px-8 md:py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm md:text-base font-bold tracking-wide hover:opacity-90 transition-opacity border border-transparent"
                >
                  সময়সূচী দেখুন
                </a>
                <a
                  href="#pdf-viewer"
                  className="px-6 py-3 md:px-8 md:py-3.5 rounded-full bg-white text-orange-600 text-sm md:text-base font-bold tracking-wide hover:bg-orange-50 transition-colors border border-orange-200"
                >
                  লিফলেট দেখুন
                </a>
              </div>
            </div>

            {/* Right Side: 3D Image (ram.png) */}
            <div className="w-full lg:w-[45%] flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md">
                {/* Subtle back-glow for 3D effect without using shadow classes */}
                <div className="absolute inset-0 bg-orange-400/20 blur-2xl rounded-full scale-90"></div>
                <Image
                  src={bimg}
                  alt="3D Sri Ram"
                  className="w-full h-auto object-contain z-10 relative drop-shadow-none"
                  width={1000}
                  height={1000}
                  priority
                  quality={90}
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 384px, (max-width: 1024px) 448px, 512px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Viewer Section */}
      <section
        id="pdf-viewer"
        className="py-16 md:py-24 bg-white border-y border-slate-100"
      >
        <div className={CONTAINER_WIDTH}>
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 md:mb-4">
              মহোৎসবের বিস্তারিত লিফলেট
            </h2>
            <div className="w-16 md:w-24 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mb-4 md:mb-6"></div>
            <p className="text-sm md:text-base text-slate-500 font-medium">
              নিচের প্রিভিউ থেকে সরাসরি লিফলেটটি পড়ুন অথবা ডাউনলোড করুন
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Iframe Container */}
            <div className="w-full rounded-2xl md:rounded-3xl border-2 border-slate-200 bg-slate-50 overflow-hidden mb-6 md:mb-8 relative h-[450px] md:h-[600px]">
              <iframe
                src={previewUrl}
                width="100%"
                height="100%"
                allow="autoplay"
                className="border-none w-full h-full"
                title="Festival Leaflet PDF"
              ></iframe>
            </div>

            {/* Action Buttons for PDF properly aligned */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4">
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 md:py-3 text-xs md:text-sm flex items-center justify-center gap-2 rounded-full bg-orange-600 text-white font-bold transition-colors hover:bg-orange-700 border border-transparent"
              >
                <ArrowDownToLine size={16} />
                <span>ডাউনলোড করুন</span>
              </a>
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 md:py-3 text-xs md:text-sm flex items-center justify-center gap-2 rounded-full bg-white text-slate-700 font-bold hover:bg-slate-50 transition-colors border border-slate-300"
              >
                <Eye size={16} />
                <span>ফুলস্ক্রিনে দেখুন</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-16 md:py-24 bg-[#FAFAFA]">
        <div className={CONTAINER_WIDTH}>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 md:mb-4">
              মহোৎসবের সময়সূচী
            </h2>
            <div className="w-16 md:w-24 h-1.5 bg-linear-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
          </div>

          <div className="flex justify-center mb-10 md:mb-12">
            <div className="inline-flex p-1 md:p-1.5 bg-slate-100 rounded-full border border-slate-200 w-full sm:w-auto flex-col sm:flex-row gap-1 sm:gap-0">
              <button
                onClick={() => setActiveTab("ramNavami")}
                className={`px-6 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${activeTab === "ramNavami" ? "bg-orange-600 text-white border-transparent" : "text-slate-600 hover:text-orange-600"}`}
              >
                শ্রী রাম নবমী মহোৎসব
              </button>
              <button
                onClick={() => setActiveTab("hanumanJayanti")}
                className={`px-6 py-2.5 md:py-3 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${activeTab === "hanumanJayanti" ? "bg-orange-600 text-white border-transparent" : "text-slate-600 hover:text-orange-600"}`}
              >
                হনুমান জয়ন্তী মহোৎসব
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-4">
            {(activeTab === "ramNavami"
              ? ramNavamiSchedule
              : hanumanJayantiSchedule
            ).map((day, index) => (
              <div
                key={index}
                className={`bg-white border border-slate-200 rounded-md p-6 md:p-8 hover:border-orange-400 transition-all duration-300 ${index === 1 ? "lg:col-span-2" : ""}`}
              >
                <div className="inline-block px-3 py-1 md:px-4 md:py-1.5 bg-orange-50 text-orange-700 font-bold text-xs md:text-sm rounded-full mb-4 md:mb-6 border border-orange-100 ">
                  {day.date.split(",")[0]}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6 border-b border-slate-100 pb-3 md:pb-4">
                  {day.date.split(",")[1]}
                </h3>
                <div
                  className={`grid grid-cols-1 ${index === 1 ? "md:grid-cols-2 gap-x-6 md:gap-x-8" : ""} gap-y-3 md:gap-y-4`}
                >
                  {day.events.map((event, i) => (
                    <div key={i} className="flex items-start gap-2.5 md:gap-3">
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 mt-1.5 md:mt-2 rounded-full bg-orange-400 shrink-0"></div>
                      <span className="text-sm font-bold md:text-base text-slate-500  leading-relaxed">
                        {event}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Section */}
      <section
        id="committee"
        className="py-16 md:py-24 bg-white border-t border-slate-100"
      >
        <div className={CONTAINER_WIDTH}>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 md:mb-4">
              মৌলভীবাজার রাম নবমী উদযাপন পরিষদ
            </h2>
            <p className="text-sm md:text-base text-slate-500 font-medium">
              সদস্য তালিকা - ২০২৬
            </p>
            <div className="w-16 md:w-24 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mt-4 md:mt-6"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {committeeData.map((group, idx) => (
              <div
                key={idx}
                className={`bg-[#FAFAFA] border border-slate-200 rounded-md p-5 md:p-6 hover:border-orange-300 transition-colors ${group.names.length > 200 ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <h3 className="text-lg md:text-xl font-bold text-orange-600 mb-3 md:mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-5 md:h-6 bg-orange-500 rounded-full block"></span>
                  {group.role}
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed text-xs md:text-sm">
                  {group.names}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact (Completely Orange Theme - No Black) */}
      <footer
        id="contact"
        className="bg-white border-t border-slate-200 pt-16 pb-8"
      >
        <div className={CONTAINER_WIDTH}>
          {/* Header - Matches the Website Title Style */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-50 rounded-full mb-4 border border-orange-100 text-orange-600">
              <MapPin size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight">
              যোগাযোগের ঠিকানা
            </h2>
            <p className="text-sm md:text-base text-slate-500 font-medium">
              {festivalLocation}
            </p>
            <div className="w-16 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mt-6"></div>
          </div>

          {/* Contacts Grid - Uniform Cards with no shadows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-16 items-stretch">
            {mainContacts.map((contact, i) => (
              <div
                key={i}
                className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-6 text-center hover:border-orange-400 transition-all flex flex-col h-full group"
              >
                <div className="flex-grow">
                  <p className="text-orange-600 font-bold text-[10px] md:text-xs mb-2 uppercase tracking-widest">
                    {contact.title}
                  </p>
                  <h4 className="text-slate-900 font-bold text-lg mb-4 leading-tight">
                    {contact.name}
                  </h4>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  {/* Copy Button Style matching the Schedule Tab */}
                  <button
                    onClick={() => copyToClipboard(contact.phone, i)}
                    className={`flex items-center justify-center gap-2 font-bold text-sm py-2.5 px-3 rounded-xl border transition-all active:scale-95 w-full ${
                      copiedId === i
                        ? "bg-green-50 border-green-200 text-green-600"
                        : "bg-white border-slate-200 text-slate-700 hover:border-orange-300 hover:text-orange-600"
                    }`}
                  >
                    {copiedId === i ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} className="opacity-60" />
                    )}
                    <span className="font-sans tracking-tight">
                      {contact.phone}
                    </span>
                  </button>

                  <a
                    href={`tel:${contact.phone}`}
                    className="text-[10px] text-slate-400 font-bold hover:text-orange-600 uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors pt-1"
                  >
                    <Phone size={10} /> Direct Call
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer - Light & Clean */}
          <div className="max-w-2xl mx-auto p-5 border border-orange-200 bg-orange-50/50 rounded-2xl mb-16">
            <div className="flex items-start gap-4">
              <div className="shrink-0 bg-orange-500 p-2 rounded-lg text-white">
                <AlertTriangle size={18} />
              </div>
              <p className="text-slate-700 font-medium text-xs md:text-sm leading-relaxed text-left">
                <span className="font-bold text-orange-600 underline underline-offset-2">
                  বি:দ্র:
                </span>{" "}
                আমাদের এই উৎসবের পবিত্রতা রক্ষার্থে অনুগ্রহ করে ধর্মীয় কার্ডটি
                যত্রতত্র না ফেলে শ্রদ্ধার সাথে নিকটস্থ কোনো জলাশয় বা জলে ফেলুন।
              </p>
            </div>
          </div>

          {/* Bottom Footer - Polished look */}
          <div className="pt-8 border-t border-slate-100">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
              <p className="text-slate-500 text-xs md:text-sm font-medium order-2 md:order-1">
                &copy; {new Date().getFullYear()} উদযাপন পরিষদ, মৌলভীবাজার।
                সর্বস্বত্ব সংরক্ষিত।
              </p>

              <div className="flex items-center gap-3 order-1 md:order-2">
                <Heart size={16} className="text-orange-500 fill-orange-500" />
                <span className="font-black text-slate-900 text-lg md:text-xl tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600">
                  জয় শ্রীরাম
                </span>
                <Heart size={16} className="text-orange-500 fill-orange-500" />
              </div>
            </div>

            {/* Developer Credit - Professional Style */}
            <div
              className="text-center border-t border-slate-50 pt-6 
           z-50 bottom-0 left-0 w-full bg-white/90 backdrop-blur-sm"
            >
              <a
                href="https://digontha.is-a.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-600 transition-all text-xs font-medium group"
              >
                <span className="opacity-70 ">Crafted with devotion by</span>
                <span className="text-slate-900 font-bold border-b border-transparent group-hover:border-orange-500 pb-0.5 transition-all">
                  Digontha Das
                </span>
                <ExternalLink
                  size={12}
                  className="opacity-40 group-hover:opacity-100"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}