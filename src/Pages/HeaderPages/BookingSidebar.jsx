
import React from "react";
import {
  X,
  CarFront,
  CalendarDays,
  MapPin,
  User,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function BookingSidebar({ isOpen, onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking submitted successfully!");
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-[480px] flex-col bg-white shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-[#111827] px-6 py-7 text-white">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-500/10" />
          <div className="absolute -bottom-16 right-20 h-40 w-40 rounded-full bg-yellow-500/10" />

          <div className="relative flex items-start justify-between">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-yellow-400">
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                Premium Car Rental
              </span>

              <h2 className="text-3xl font-bold tracking-tight">
                Book Your <span className="text-yellow-400">Car</span>
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Complete your details and reserve your ride.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/20 p-2.5 text-white transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
            >
              <X size={21} />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Booking Info */}
          <div className="mb-7 flex items-center gap-3 rounded-xl border border-yellow-200 bg-yellow-50 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-black">
              <CarFront size={25} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Your Booking Request
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Select your preferred car and rental details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Personal Details */}
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
                Personal Information
              </h3>

              <div className="space-y-3">
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                  />
                </div>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                  />
                </div>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                  />
                </div>
              </div>
            </div>

            {/* Rental Details */}
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
                Rental Details
              </h3>

              <div className="space-y-3">
                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Pickup Location"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-600">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 py-3 pl-9 pr-2 text-xs text-gray-700 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-600">
                      Return Date
                    </label>
                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 py-3 pl-9 pr-2 text-xs text-gray-700 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
                      />
                    </div>
                  </div>
                </div>

                <select
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-600 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                >
                  <option value="" disabled>
                    Select Car Type
                  </option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Sports">Sports</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-800">
                Additional Message
              </h3>

              <div className="relative">
                <MessageSquare
                  size={18}
                  className="absolute left-4 top-4 text-gray-400"
                />
                <textarea
                  rows={3}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-2 focus:ring-yellow-100"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-yellow-400 py-4 font-bold text-gray-950 shadow-lg shadow-yellow-400/20 transition hover:bg-yellow-500"
            >
              Submit Booking
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <div className="flex items-center justify-center gap-2 pb-2 text-xs text-gray-400">
              <ShieldCheck size={16} className="text-green-600" />
              Your information is safe with us.
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
