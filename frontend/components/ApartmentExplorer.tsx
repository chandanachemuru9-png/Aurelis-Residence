"use client";

import { useState } from "react";
import { X, BedDouble, Bath, Maximize, CheckCircle } from "lucide-react";

const apartments = [
  { id: "A-01", type: "2 BHK Corner", area: 1250, beds: 2, baths: 2, balcony: 2, available: true },
  { id: "A-02", type: "3 BHK Premium", area: 1650, beds: 3, baths: 3, balcony: 2, available: true },
  { id: "A-03", type: "3 BHK Luxury", area: 1850, beds: 3, baths: 3, balcony: 3, available: false },
  { id: "A-04", type: "2 BHK Deluxe", area: 1350, beds: 2, baths: 2, balcony: 1, available: true },
];

export default function ApartmentExplorer() {
  const [floor, setFloor] = useState(5);
  const [selected, setSelected] = useState(apartments[0]);
  const [showPlan, setShowPlan] = useState(false);

  return (
    <section className="bg-[#101a25] text-white px-6 md:px-20 py-20">
      <div className="mb-10">
        <p className="text-[#d7bd8a] tracking-[0.3em] text-sm">
          FIND YOUR SPACE
        </p>
        <h2 className="text-4xl md:text-5xl font-serif mt-4">
          Explore Apartments
        </h2>
        <p className="text-gray-400 mt-4">
          Discover thoughtfully designed residences at Aurelia.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-10 items-center">
        <span className="text-gray-300 mr-3">Choose floor:</span>
        {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => {
              setFloor(n);
              setSelected(apartments[0]);
            }}
            className={`w-10 h-10 rounded ${
              floor === n
                ? "bg-[#d7bd8a] text-black"
                : "bg-[#263747] text-white"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Apartment floor layout */}
        <div className="bg-[#192a39] rounded-xl p-6">
          <h3 className="text-xl font-serif mb-2">
            Level {floor} – Floor Layout
          </h3>
          <p className="text-sm text-gray-400 mb-7">
            Select an apartment to view its details.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {apartments.map((apt) => (
              <button
                key={apt.id}
                onClick={() => setSelected(apt)}
                className={`min-h-36 p-5 rounded-lg border text-left transition ${
                  selected.id === apt.id
                    ? "border-[#d7bd8a] bg-[#394452]"
                    : "border-white/10 bg-[#233647] hover:border-[#d7bd8a]"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[#d7bd8a] font-semibold">
                    {apt.id}
                  </span>
                  <span className={`text-xs ${
                    apt.available ? "text-green-400" : "text-red-400"
                  }`}>
                    {apt.available ? "Available" : "Sold"}
                  </span>
                </div>

                <h4 className="mt-4 font-medium">{apt.type}</h4>
                <p className="text-sm text-gray-400 mt-2">
                  {apt.area} sq.ft
                </p>
              </button>
            ))}
          </div>

          <div className="mt-7 flex gap-5 flex-wrap text-xs text-gray-400">
            <span>■ Selected apartment</span>
            <span className="text-green-400">■ Available</span>
            <span className="text-red-400">■ Sold</span>
          </div>
        </div>

        {/* Apartment details */}
        <div className="bg-[#192a39] rounded-xl p-7">
          <p className="text-[#d7bd8a] tracking-widest text-sm">
            APARTMENT DETAILS
          </p>

          <h3 className="text-3xl font-serif mt-4">
            {selected.type}
          </h3>

          <p className="text-gray-400 mt-2">
            Apartment {selected.id} · Level {floor}
          </p>

          <div className="grid grid-cols-2 gap-5 mt-10">
            <div className="bg-[#263747] p-5 rounded-lg">
              <Maximize className="text-[#d7bd8a]" />
              <p className="text-2xl mt-3">{selected.area}</p>
              <p className="text-gray-400 text-sm">Square feet</p>
            </div>

            <div className="bg-[#263747] p-5 rounded-lg">
              <BedDouble className="text-[#d7bd8a]" />
              <p className="text-2xl mt-3">{selected.beds}</p>
              <p className="text-gray-400 text-sm">Bedrooms</p>
            </div>

            <div className="bg-[#263747] p-5 rounded-lg">
              <Bath className="text-[#d7bd8a]" />
              <p className="text-2xl mt-3">{selected.baths}</p>
              <p className="text-gray-400 text-sm">Bathrooms</p>
            </div>

            <div className="bg-[#263747] p-5 rounded-lg">
              <Maximize className="text-[#d7bd8a]" />
              <p className="text-2xl mt-3">{selected.balcony}</p>
              <p className="text-gray-400 text-sm">Balconies</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-8">
            <CheckCircle
              size={20}
              className={selected.available ? "text-green-400" : "text-red-400"}
            />
            <span className={selected.available ? "text-green-400" : "text-red-400"}>
              {selected.available ? "Currently Available" : "Already Sold"}
            </span>
          </div>

          <button
            onClick={() => setShowPlan(true)}
            className="mt-7 w-full bg-[#d7bd8a] text-black py-4 font-medium"
          >
            View Apartment Floor Plan
          </button>
        </div>
      </div>

      {/* Floor plan modal */}
      {showPlan && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#172535] rounded-xl p-6 max-w-2xl w-full relative">
            <button
              onClick={() => setShowPlan(false)}
              className="absolute right-5 top-5 text-white"
              aria-label="Close floor plan"
            >
              <X />
            </button>

            <p className="text-[#d7bd8a] text-sm tracking-widest">
              AURELIA RESIDENCES
            </p>

            <h3 className="text-2xl font-serif mt-3">
              {selected.type} – Floor Plan
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              {selected.area} sq.ft · Apartment {selected.id}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-8 bg-[#d9d0bc] p-3 rounded text-black">
              <div className="col-span-2 grid grid-cols-2 gap-2">
                <div className="h-24 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                  Living Room
                </div>
                <div className="h-24 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                  Kitchen
                </div>
              </div>

              <div className="h-24 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                Bedroom 1
              </div>
              <div className="h-24 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                Bedroom 2
              </div>

              <div className="h-20 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                Bathroom
              </div>
              <div className="h-20 border-2 border-[#5c5140] flex items-center justify-center text-sm font-semibold">
                Balcony
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              Illustrative layout. Room configuration varies by apartment type.
            </p>

            <a
              href="#contact"
              onClick={() => setShowPlan(false)}
              className="block text-center bg-[#d7bd8a] text-black py-3 mt-6"
            >
              Book a Viewing
            </a>
          </div>
        </div>
      )}
    </section>
  );
}