import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Image from 'next/image';
import { CheckCircleIcon } from '@heroicons/react/20/solid';

export const metadata: Metadata = {
  title: "Automation Solutions",
  description: "Smart farming solutions for modern agriculture.",
};

const features = [
  'Climate control automation',
  'Irrigation systems',
  'Monitoring solutions',
  'Remote management',
];

export default function AutomationSolutions() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 w-full px-4 py-12 bg-white">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-[#1b5e20] mb-4">Automation Solutions</h1>
              <p className="text-lg text-gray-700 mb-6">
                Smart farming solutions for modern agriculture. Automate your farm for efficiency, precision, and peace of mind with our advanced systems.
              </p>
              <ul className="space-y-4 mb-6">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-x-3">
                    <CheckCircleIcon className="h-6 w-5 text-[#2e7d32]" aria-hidden="true" />
                    <span className="text-gray-700 text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex justify-center w-full">
              <div className="relative overflow-hidden w-full max-w-xs aspect-[4/3] bg-gradient-to-br from-green-100 to-emerald-200 rounded-xl flex items-center justify-center">
                <Image src="/products/industrial-exhaust-fan/main.jpg" alt="Automation Solutions" fill sizes="320px" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 