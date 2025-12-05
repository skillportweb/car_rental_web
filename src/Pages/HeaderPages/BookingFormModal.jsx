import React, { useState } from "react";

const carTypes = [
  "Hatchback",
  "Sedan",
  "SUV",
  "Traveller",
  "Luxury",
  "Vintage",
  "Premium",
  "Airport Transfer",
  "Outstation Ride",
];

function BookingFormModal({ open, onClose }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    pickup: "",
    drop: "",
    start: "",
    end: "",
    carType: "",
    instructions: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full Name is required";
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = "Valid Email is required";
    if (!form.phone.trim() || !/^\d{10,}$/.test(form.phone)) errs.phone = "Valid Phone Number is required";
    if (!form.pickup.trim()) errs.pickup = "Pickup Location is required";
    if (!form.drop.trim()) errs.drop = "Drop Location is required";
    if (!form.start.trim()) errs.start = "Start Date & Time is required";
    if (!form.end.trim()) errs.end = "End Date & Time is required";
    if (!form.carType.trim()) errs.carType = "Type of Car is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/1 backdrop-blur-sm transition-opacity duration-300 pointer-events-auto"
        onClick={onClose}
        />
      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl p-7 md:p-8 animate-fadeInScale pointer-events-auto">
        {/* Close Button */}
        <button
          type="button"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold focus:outline-none"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">Book Your Car</h3>
        <p className="text-sm text-gray-500 mb-6 text-center">Fill in your details and we'll get back to you soon.</p>
        <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
          <div>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name*"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.fullName ? 'border-red-400' : 'border-gray-200'}`}
              value={form.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email*"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
          </div>
          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number*"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.phone ? 'border-red-400' : 'border-gray-200'}`}
              value={form.phone}
              onChange={handleChange}
              maxLength={14}
            />
            {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              name="pickup"
              placeholder="Pickup Location*"
              className={`w-1/2 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.pickup ? 'border-red-400' : 'border-gray-200'}`}
              value={form.pickup}
              onChange={handleChange}
            />
            <input
              type="text"
              name="drop"
              placeholder="Drop Location*"
              className={`w-1/2 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.drop ? 'border-red-400' : 'border-gray-200'}`}
              value={form.drop}
              onChange={handleChange}
            />
          </div>
          <div className="flex gap-2">
            <input
              type="datetime-local"
              name="start"
              className={`w-1/2 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.start ? 'border-red-400' : 'border-gray-200'}`}
              value={form.start}
              onChange={handleChange}
            />
            <input
              type="datetime-local"
              name="end"
              className={`w-1/2 px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.end ? 'border-red-400' : 'border-gray-200'}`}
              value={form.end}
              onChange={handleChange}
            />
          </div>
          <div>
            <select
              name="carType"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 ${errors.carType ? 'border-red-400' : 'border-gray-200'}`}
              value={form.carType}
              onChange={handleChange}
            >
              <option value="">Type of Car*</option>
              {carTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.carType && <span className="text-xs text-red-500">{errors.carType}</span>}
          </div>
          <div>
            <textarea
              name="instructions"
              rows={3}
              placeholder="Additional Instructions (optional)"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-gray-50 text-gray-900 resize-none"
              value={form.instructions}
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 mt-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-full text-lg shadow-lg transition disabled:opacity-60"
            disabled={submitted}
          >
            {submitted ? "Booking Sent!" : "Book Now"}
          </button>
        </form>
      </div>
      <style>{`
        .animate-fadeInScale {
          animation: fadeInScale 0.35s cubic-bezier(.4,0,.2,1);
        }
        @keyframes fadeInScale {
          0% { opacity: 0; transform: scale(0.85); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default BookingFormModal;
