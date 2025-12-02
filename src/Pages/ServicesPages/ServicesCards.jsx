import React from "react";
import { Car, ShieldCheck, CarFront, CarTaxiFront } from "lucide-react";

const servicesData = [
    {
        id: "01",
        title: "Corporate car rental",
        icon: <Car className="w-12 h-12" />,
        desc: "Open multiply a green form lesser their from in made herb multiply"
    },
    {
        id: "02",
        title: "Car rental with driver",
        icon: <CarTaxiFront className="w-12 h-12" />,
        desc: "Open multiply a green form lesser their from in made herb multiply"
    },
    {
        id: "03",
        title: "Airport transfer",
        icon: <CarFront className="w-12 h-12" />,
        desc: "Open multiply a green form lesser their from in made herb multiply"
    },
    {
        id: "04",
        title: "Fleet leasing",
        icon: <ShieldCheck className="w-12 h-12" />,
        desc: "Open multiply a green form lesser their from in made herb multiply"
    }
];

export default function ServicesCards() {
    return (
        <div className="container mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {servicesData.map((item) => (
                    <div
                        key={item.id}
                        className="bg-[#1A1A2E] text-white rounded-2xl p-8 relative overflow-hidden shadow-xl transition-all duration-500 ease-in-out hover:bg-[#F59E0B] group cursor-pointer"
                    >


                        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-16 translate-x-16 transition-transform duration-500 ease-in-out group-hover:translate-x-20 group-hover:-translate-y-20"></div>


                        <div className="absolute top-6 right-0 bg-white text-black rounded-l-xl px-4 py-2 font-bold text-lg z-10 transition-all duration-500 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1">
                            {item.id}
                        </div>


                        <div className="text-[#F59E0B] group-hover:text-white transition-colors duration-500 ease-in-out mb-6">
                            {item.icon}
                        </div>


                        <h3 className="text-[#F59E0B] group-hover:text-white text-xl font-bold mt-4 mb-3 transition-colors duration-500 ease-in-out">
                            {item.title}
                        </h3>


                        <p className="text-gray-300 group-hover:text-white text-sm leading-relaxed transition-colors duration-500 ease-in-out">
                            {item.desc}
                        </p>


                        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#F59E0B] group-hover:bg-white transition-colors duration-500 ease-in-out"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
