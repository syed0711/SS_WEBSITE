import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import { CheckCircleIcon } from '@heroicons/react/20/solid';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Solar Dryer",
  description: "Eco-friendly solar drying systems for agricultural products.",
};

const features = [
  'Custom dryer design',
  'Solar panel installation',
  'Temperature monitoring',
  'Energy efficient operation',
];

export default function SolarDryer() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 w-full px-4 py-12 bg-white">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Solar Dryer</h1>
              <p className="text-lg text-gray-700 mb-6">
                Eco-friendly solar drying systems for agricultural products. Our solar dryers provide a sustainable and cost-effective solution for drying fruits, vegetables, herbs, and other agricultural produce while maintaining quality and nutritional value.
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
              <div className="relative overflow-hidden w-full max-w-xs aspect-[4/3] bg-green-50 rounded-xl flex items-center justify-center">
                <Image src="/services/solar-dryer/main.jpg" alt="Solar Dryer" fill sizes="320px" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
