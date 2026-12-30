import React from "react";
import logo from "./assets/logo.png";
import card1 from "./assets/card-1.jpeg";
import card2 from "./assets/card-2.jpeg";
import { motion } from "framer-motion";
import {
  Activity,
  FlaskConical,
  Brain,
  ScanLine,
  Weight,
  Stethoscope,
  HeartPulse,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

export default function HealthCardLanding() {
  return (
    <div className="font-sans bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white overflow-x-hidden">
      {/* Header / Logo */}
      <header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-xl border border-white/40">
            <img src={logo} alt="logo" className="w-10 h-10" />
          </div>
          <h1 className="font-bold text-lg text-white">Neuro Care</h1>
        </div>

        <a
          href="#cta"
          className="border border-white/30 px-4 py-2 rounded-xl text-sm hover:bg-white/10"
        >
          Contact
        </a>
      </header>

      {/* Hero */}
      <section className="relative py-16 px-6 text-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="max-w-4xl mx-auto backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-300 to-blue-400 bg-clip-text text-transparent">
            Neuro Care Health Card
          </h1>

          <p className="mt-4 text-gray-200">
            আপনার সুস্থতার জন্য আমাদের প্রতিশ্রুতি
          </p>
        </motion.div>
      </section>

      {/* Health Card Preview Section */}
      <section className="px-6 mt-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 place-items-center">
            {/* Card 1 */}
            <div className="group relative w-[280px] md:w-[320px]">
              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition"></div>

              {/* Card */}
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl transform group-hover:-translate-y-2 group-hover:scale-105 transition duration-500">
                <img
                  src={card1}
                  alt="Health Card Front"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative w-[280px] md:w-[320px]">
              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition"></div>

              {/* Card */}
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl transform group-hover:-translate-y-2 group-hover:scale-105 transition duration-500">
                <img
                  src={card2}
                  alt="Health Card Back"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          className="text-3xl font-bold text-center"
        >
          Health Card Benefits
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {[
            {
              icon: Activity,
              title: "Physiotherapy – 30% OFF",
              sub: "ফিজিওথেরাপি – ৩০% ছাড়",
            },
            {
              icon: FlaskConical,
              title: "Lab Tests – 30% Discount",
              sub: "ল্যাব টেস্ট – ৩০%",
            },
            {
              icon: ScanLine,
              title: "Radiology – 25% OFF",
              sub: "রেডিওলজি – ২৫%",
            },
            { icon: Brain, title: "CP Management – 20%", sub: "সিপি – ২০%" },
            { icon: Weight, title: "Obesity – 25% OFF", sub: "ওবেসিটি – ২৫%" },
            {
              icon: Stethoscope,
              title: "Priority Doctor Access",
              sub: "অগ্রাধিকার সুবিধা",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl shadow-xl"
              >
                <Icon className="w-8 h-8 text-teal-300" />
                <p className="mt-4 font-semibold">{item.title}</p>
                <p className="text-gray-300 text-sm">{item.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Pulse Check */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mt-10 bg-gradient-to-r from-pink-500 to-red-500 p-6 rounded-2xl text-center shadow-lg flex flex-col items-center"
        >
          <HeartPulse className="w-8 h-8 mb-2" />
          <p className="font-semibold">Free Pulse Rate Check</p>
          <p className="text-sm opacity-90">ফ্রি পালস রেট চেক</p>
        </motion.div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          className="max-w-3xl mx-auto backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl"
        >
          <h2 className="text-3xl font-bold">Contact Now</h2>

          <div className="mt-6 flex flex-col md:flex-row justify-center gap-4">
            <a
              href="tel:01847552518"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold"
            >
              📲 Call Now
            </a>

            <a
              href="https://wa.me/8801847552518"
              className="bg-green-500 px-6 py-3 rounded-xl font-semibold"
            >
              💬 WhatsApp
            </a>
          </div>

          <p className="mt-4 text-sm text-gray-300">01847552518</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 py-6 text-sm">
        © {new Date().getFullYear()} Neuro Care
      </footer>
    </div>
  );
}
