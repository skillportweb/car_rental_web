import React from "react";
import { X } from "lucide-react";

export default function BookingSidebar({ isOpen, onClose }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Booking submitted!");
    };

    return (
        <>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-[rgba(0,0,0,0.3)] z-40"
                    onClick={onClose}
                ></div>
            )}


            <div
                className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="p-6 h-full overflow-y-auto relative">

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
                    >
                        <X size={24} className="text-black" />
                    </button>

                    <h2 className="text-2xl font-bold text-black mb-6">Book Your Car</h2>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border rounded-lg" />
                        <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border rounded-lg" />
                        <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border rounded-lg" />
                        <input type="text" placeholder="Pickup Location" className="w-full px-4 py-3 border rounded-lg" />
                        <input type="date" className="w-full px-4 py-3 border rounded-lg" />
                        <input type="date" className="w-full px-4 py-3 border rounded-lg" />

                        <select className="w-full px-4 py-3 border rounded-lg">
                            <option>Select car type</option>
                            <option>Sedan</option>
                            <option>SUV</option>
                            <option>Luxury</option>
                            <option>Sports</option>
                        </select>

                        <textarea rows={3} placeholder="Message" className="w-full px-4 py-3 border rounded-lg"></textarea>

                        <button
                            type="submit"
                            className="w-full bg-yellow-500 text-white font-semibold py-3 rounded-lg hover:bg-yellow-600 transition"
                        >
                            Submit Booking
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
