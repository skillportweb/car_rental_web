
// import React, { useState } from "react";
// import {
//   Search,
//   ChevronDown,
//   X,
//   Fuel,
//   Users,
//   Gauge,
//   Cog,
//   CalendarDays,
//   Palette,
//   Car,
//   Tag,
//   PhoneCall,
//   ArrowRight,
// } from "lucide-react";

// const cars = [
//   { id: 1, name: "Hyundai Creta", brand: "Hyundai", price: "₹11.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "White", type: "SUV", image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=1200", description: "A stylish and comfortable SUV with premium interiors, advanced safety features and excellent road performance." },
//   { id: 2, name: "Tata Nexon", brand: "Tata", price: "₹8.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "17 KM/L", seats: 5, color: "Blue", type: "SUV", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "A powerful compact SUV offering impressive safety, modern technology and comfortable driving." },
//   { id: 3, name: "Mahindra XUV700", brand: "Mahindra", price: "₹14.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "16 KM/L", seats: 7, color: "Black", type: "SUV", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200", description: "A premium family SUV featuring advanced technology, spacious interiors and powerful performance." },
//   { id: 4, name: "Maruti Swift", brand: "Maruti", price: "₹6.50 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "24 KM/L", seats: 5, color: "Red", type: "Hatchback", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200", description: "A sporty hatchback designed for city driving with excellent fuel efficiency and easy handling." },
//   { id: 5, name: "Kia Seltos", brand: "Kia", price: "₹10.90 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "SUV", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200", description: "A modern SUV with bold exterior styling, connected technology and premium comfort." },
//   { id: 6, name: "Toyota Fortuner", brand: "Toyota", price: "₹33.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "14 KM/L", seats: 7, color: "Black", type: "SUV", image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=1200", description: "A powerful luxury SUV built for adventurous journeys and premium driving experiences." },
//   { id: 7, name: "Honda City", brand: "Honda", price: "₹12.00 Lakh", year: 2025, fuel: "Petrol", transmission: "CVT", mileage: "18 KM/L", seats: 5, color: "White", type: "Sedan", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200", description: "A sophisticated sedan with comfortable seating, elegant styling and refined performance." },
//   { id: 8, name: "BMW 3 Series", brand: "BMW", price: "₹72.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "15 KM/L", seats: 5, color: "Blue", type: "Luxury", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200", description: "A luxury sports sedan combining dynamic performance, elegant design and premium interiors." },
//   { id: 9, name: "Mercedes C-Class", brand: "Mercedes", price: "₹61.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "16 KM/L", seats: 5, color: "Black", type: "Luxury", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200", description: "An elegant luxury sedan featuring sophisticated technology and exceptional comfort." },
//   { id: 10, name: "Audi A4", brand: "Audi", price: "₹46.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "Luxury", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200", description: "A premium sedan with refined engineering, modern styling and a comfortable cabin." },
//   { id: 11, name: "Range Rover Evoque", brand: "Land Rover", price: "₹67.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "14 KM/L", seats: 5, color: "White", type: "Luxury", image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=1200", description: "A luxury SUV with distinctive styling, premium finishes and impressive road presence." },
//   { id: 12, name: "Mahindra Thar", brand: "Mahindra", price: "₹11.50 Lakh", year: 2025, fuel: "Diesel", transmission: "Manual", mileage: "15 KM/L", seats: 4, color: "Green", type: "Off-Road", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "An iconic off-road SUV made for adventure, rough terrain and exciting journeys." },
//   { id: 13, name: "Volkswagen Polo", brand: "Volkswagen", price: "₹8.00 Lakh", year: 2024, fuel: "Petrol", transmission: "Manual", mileage: "18 KM/L", seats: 5, color: "Red", type: "Hatchback", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200", description: "A sporty and practical hatchback with European styling and responsive handling." },
//   { id: 14, name: "Skoda Slavia", brand: "Skoda", price: "₹10.50 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "19 KM/L", seats: 5, color: "Blue", type: "Sedan", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200", description: "A premium sedan offering elegant design, spacious interiors and enjoyable performance." },
//   { id: 15, name: "Maruti Baleno", brand: "Maruti", price: "₹6.80 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "22 KM/L", seats: 5, color: "Silver", type: "Hatchback", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200", description: "A practical premium hatchback with spacious interiors and efficient city performance." },
//   { id: 16, name: "Kia Carens", brand: "Kia", price: "₹10.50 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "16 KM/L", seats: 7, color: "White", type: "MUV", image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200", description: "A spacious family MUV with flexible seating and comfortable long-distance driving." },
//   { id: 17, name: "Hyundai Verna", brand: "Hyundai", price: "₹10.80 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "18 KM/L", seats: 5, color: "Black", type: "Sedan", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200", description: "A contemporary sedan featuring futuristic styling, modern technology and refined comfort." },
//   { id: 18, name: "Porsche 911", brand: "Porsche", price: "₹2.00 Crore", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "10 KM/L", seats: 4, color: "Yellow", type: "Sports", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200", description: "An iconic sports car delivering exhilarating performance, precision handling and timeless design." },
//   { id: 19, name: "Jeep Compass", brand: "Jeep", price: "₹18.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "SUV", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "A premium SUV with robust construction, confident handling and comfortable interiors." },
//   { id: 20, name: "Tesla Model 3", brand: "Tesla", price: "₹60.00 Lakh", year: 2025, fuel: "Electric", transmission: "Automatic", mileage: "500 KM/Charge", seats: 5, color: "White", type: "Electric", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200", description: "A futuristic electric sedan featuring advanced technology, impressive range and minimalist interiors." },
// ];

// const brands = ["All", ...new Set(cars.map((car) => car.brand))];

// const specifications = [
//   { label: "Year", key: "year", icon: CalendarDays },
//   { label: "Fuel", key: "fuel", icon: Fuel },
//   { label: "Transmission", key: "transmission", icon: Cog },
//   { label: "Mileage", key: "mileage", icon: Gauge },
//   { label: "Seats", key: "seats", icon: Users, format: (value) => value },
//   { label: "Color", key: "color", icon: Palette },
//   { label: "Type", key: "type", icon: Car },
//   { label: "Brand", key: "brand", icon: Tag },
// ];

// function CarCard() {
//   const [selectedCar, setSelectedCar] = useState(null);
//   const [search, setSearch] = useState("");
//   const [activeBrand, setActiveBrand] = useState("All");
//   const [showFilter, setShowFilter] = useState(false);

//   const filteredCars = cars.filter((car) => {
//     const searchMatch =
//       car.name.toLowerCase().includes(search.toLowerCase()) ||
//       car.brand.toLowerCase().includes(search.toLowerCase());

//     const brandMatch =
//       activeBrand === "All" || car.brand === activeBrand;

//     return searchMatch && brandMatch;
//   });

//   const closeModal = () => setSelectedCar(null);

//   const enquireNow = () => {
//     alert(`Enquiry submitted for ${selectedCar.name}`);
//   };

//   return (
//     <section className="min-h-screen bg-[#f5f6fa] py-10">

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Heading */}
//         <div className="mb-8">
//           <p className="text-[#d99b00] font-bold text-sm uppercase tracking-widest">
//             Our Collection
//           </p>
//           <h2 className="text-3xl md:text-4xl font-extrabold text-[#111c3e] mt-2">
//             Explore Our Cars
//           </h2>
//           <p className="text-gray-500 mt-2">
//             Find your perfect car from our premium collection.
//           </p>
//         </div>

//         {/* Search and Filter */}
//         <div className="flex flex-col md:flex-row gap-4 mb-8">

//           <div className="relative flex-1">
//             <Search
//               size={20}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//             />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search car or brand..."
//               className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#e6a800] transition"
//             />
//           </div>

//           <div className="relative md:w-64">
//             <button
//               onClick={() => setShowFilter(!showFilter)}
//               className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl px-5 py-4 font-semibold text-[#111c3e]"
//             >
//               {activeBrand === "All" ? "All Brands" : activeBrand}
//               <ChevronDown size={19} />
//             </button>

//             {showFilter && (
//               <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 z-20 p-2 max-h-64 overflow-y-auto">
//                 {brands.map((brand) => (
//                   <button
//                     key={brand}
//                     onClick={() => {
//                       setActiveBrand(brand);
//                       setShowFilter(false);
//                     }}
//                     className={`block w-full text-left px-4 py-3 rounded-lg text-sm ${
//                       activeBrand === brand
//                         ? "bg-yellow-50 text-[#d99b00] font-bold"
//                         : "hover:bg-gray-50"
//                     }`}
//                   >
//                     {brand === "All" ? "All Brands" : brand}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Car Count */}
//         <div className="flex justify-between items-center mb-6">
//           <p className="text-sm text-gray-500">
//             Showing <strong className="text-[#111c3e]">{filteredCars.length}</strong> Cars
//           </p>
//         </div>

//         {/* Car Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

//           {filteredCars.map((car) => (
//             <div
//               key={car.id}
//               className="bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300"
//             >
//               <div className="relative">
//                 <img
//                   src={car.image}
//                   alt={car.name}
//                   loading="lazy"
//                   className="w-full h-52 object-cover rounded-t-2xl"
//                 />

//                 <span className="absolute top-4 left-4 bg-[#f3b500] text-[#111c3e] text-xs font-bold px-4 py-2 rounded-full">
//                   {car.type}
//                 </span>
//               </div>

//               <div className="p-5">
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-[#d99b00] font-bold">
//                     {car.brand}
//                   </span>
//                   <span className="text-xs text-gray-400">
//                     {car.year}
//                   </span>
//                 </div>

//                 <h3 className="text-xl font-bold text-[#111c3e] mt-2">
//                   {car.name}
//                 </h3>

//                 <div className="grid grid-cols-2 gap-4 mt-5 py-5 border-y border-gray-100">
//                   <CarFeature icon={Users} label="Seats" value={car.seats} />
//                   <CarFeature icon={Fuel} label="Fuel" value={car.fuel} />
//                   <CarFeature icon={Cog} label="Transmission" value={car.transmission} />
//                   <CarFeature icon={Gauge} label="Mileage" value={car.mileage} />
//                 </div>

//                 <div className="flex justify-between items-center gap-2 mt-5">
//                   <div>
//                     <p className="text-xs text-gray-400">Starting Price</p>
//                     <p className="text-lg font-extrabold text-[#111c3e] mt-1">
//                       {car.price}
//                     </p>
//                   </div>

//                   <button
//                     onClick={() => setSelectedCar(car)}
//                     className="flex items-center gap-2 bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] px-4 py-3 rounded-xl text-sm font-bold transition"
//                   >
//                     Details <ArrowRight size={16} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}

//         </div>

//         {filteredCars.length === 0 && (
//           <div className="text-center py-16 bg-white rounded-2xl">
//             <Car size={45} className="mx-auto text-gray-300" />
//             <h3 className="text-xl font-bold mt-4">No Cars Found</h3>
//             <p className="text-gray-500 mt-2">
//               Try another car name or brand.
//             </p>
//             <button
//               onClick={() => {
//                 setSearch("");
//                 setActiveBrand("All");
//               }}
//               className="mt-4 text-[#d99b00] font-bold"
//             >
//               Clear Filters
//             </button>
//           </div>
//         )}

//       </div>

//       {/* ================= CAR DETAILS MODAL ================= */}

//       {selectedCar && (
//         <div
//           className="fixed inset-0 z-[999] bg-[#111b3a]/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 lg:p-7"
//           onClick={closeModal}
//         >
//           <div
//             className="relative w-full max-w-[1530px] bg-white rounded-2xl sm:rounded-[26px] max-h-[92vh] overflow-y-auto lg:overflow-visible shadow-2xl"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <div className="grid grid-cols-1 lg:grid-cols-2">

//               {/* LEFT IMAGE SECTION */}
//               <div className="relative min-h-[260px] sm:min-h-[350px] lg:min-h-[88vh]">

//                 <img
//                   src={selectedCar.image}
//                   alt={selectedCar.name}
//                   className="absolute inset-0 w-full h-full object-cover rounded-t-2xl lg:rounded-l-[26px] lg:rounded-tr-none"
//                 />

//                 <span className="absolute top-5 left-5 sm:top-7 sm:left-7 bg-[#f3b500] text-[#111c3e] px-5 py-3 rounded-full text-sm font-extrabold">
//                   {selectedCar.type}
//                 </span>

//               </div>

//               {/* RIGHT DETAILS SECTION */}
//               <div className="relative bg-white rounded-b-2xl lg:rounded-r-[26px] lg:rounded-bl-none">

//                 {/* Close Button */}
//                 <button
//                   onClick={closeModal}
//                   className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] flex items-center justify-center transition"
//                   aria-label="Close modal"
//                 >
//                   <X size={27} strokeWidth={2} />
//                 </button>

//                 {/* Scrollable Content */}
//                 <div className="p-5 sm:p-8 lg:p-10 xl:p-11 lg:max-h-[88vh] lg:overflow-y-auto">

//                   {/* Brand */}
//                   <p className="text-[#d99b00] text-lg font-extrabold pr-16">
//                     {selectedCar.brand}
//                   </p>

//                   {/* Car Name */}
//                   <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#111c3e] mt-4 pr-10 leading-tight">
//                     {selectedCar.name}
//                   </h2>

//                   {/* Description */}
//                   <p className="text-gray-500 text-base sm:text-lg leading-8 mt-7">
//                     {selectedCar.description}
//                   </p>

//                   {/* Specifications Grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8">

//                     {specifications.map((item) => {
//                       const Icon = item.icon;
//                       const value =
//                         item.key === "seats"
//                           ? `${selectedCar[item.key]}`
//                           : selectedCar[item.key];

//                       return (
//                         <div
//                           key={item.key}
//                           className="flex items-center gap-4 bg-[#fffaf1] border border-[#f3e2c2] rounded-2xl px-4 py-5 sm:px-5 sm:py-5 min-h-[88px]"
//                         >
//                           <Icon
//                             size={25}
//                             strokeWidth={1.8}
//                             className="text-[#d99b00] shrink-0"
//                           />

//                           <div className="min-w-0">
//                             <p className="text-sm text-gray-500">
//                               {item.label}
//                             </p>
//                             <p className="text-base sm:text-lg font-extrabold text-[#111c3e] mt-1 break-words">
//                               {value}
//                             </p>
//                           </div>
//                         </div>
//                       );
//                     })}

//                   </div>

//                   {/* Price and Enquiry */}
//                   <div className="bg-[#111c3e] rounded-2xl p-5 sm:p-7 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">

//                     <div>
//                       <p className="text-gray-300 text-sm">
//                         Price
//                       </p>
//                       <h3 className="text-3xl sm:text-4xl font-extrabold text-[#f3b500] mt-2">
//                         {selectedCar.price}
//                       </h3>
//                       <p className="text-xs text-gray-400 mt-2">
//                         Starting price
//                       </p>
//                     </div>

//                     <button
//                       onClick={enquireNow}
//                       className="flex items-center justify-center gap-3 bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] px-6 py-4 rounded-2xl font-extrabold text-base sm:text-lg whitespace-nowrap transition"
//                     >
//                       Enquire Now
//                       <PhoneCall size={21} />
//                     </button>

//                   </div>

//                   <p className="text-xs text-gray-400 mt-5 text-center">
//                     *Price and specifications are sample listing data. Confirm with the dealer.
//                   </p>

//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//     </section>
//   );
// }

// function CarFeature({ icon: Icon, label, value }) {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="bg-[#fff8e9] text-[#d99b00] p-2 rounded-lg">
//         <Icon size={18} />
//       </div>
//       <div>
//         <p className="text-xs text-gray-400">{label}</p>
//         <p className="text-sm font-bold text-[#111c3e]">{value}</p>
//       </div>
//     </div>
//   );
// }

// export default CarCard;



import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  X,
  Fuel,
  Users,
  Gauge,
  Cog,
  CalendarDays,
  Palette,
  Car,
  Tag,
  PhoneCall,
  ArrowRight,
  User,
  Mail,
  MapPin,
  MessageSquare,
} from "lucide-react";

const cars = [
  { id: 1, name: "Hyundai Creta", brand: "Hyundai", price: "₹11.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "White", type: "SUV", image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=1200", description: "A stylish and comfortable SUV with premium interiors, advanced safety features and excellent road performance." },
  { id: 2, name: "Tata Nexon", brand: "Tata", price: "₹8.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "17 KM/L", seats: 5, color: "Blue", type: "SUV", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "A powerful compact SUV offering impressive safety, modern technology and comfortable driving." },
  { id: 3, name: "Mahindra XUV700", brand: "Mahindra", price: "₹14.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "16 KM/L", seats: 7, color: "Black", type: "SUV", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200", description: "A premium family SUV featuring advanced technology, spacious interiors and powerful performance." },
  { id: 4, name: "Maruti Swift", brand: "Maruti", price: "₹6.50 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "24 KM/L", seats: 5, color: "Red", type: "Hatchback", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200", description: "A sporty hatchback designed for city driving with excellent fuel efficiency and easy handling." },
  { id: 5, name: "Kia Seltos", brand: "Kia", price: "₹10.90 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "SUV", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200", description: "A modern SUV with bold exterior styling, connected technology and premium comfort." },
  { id: 6, name: "Toyota Fortuner", brand: "Toyota", price: "₹33.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "14 KM/L", seats: 7, color: "Black", type: "SUV", image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=1200", description: "A powerful luxury SUV built for adventurous journeys and premium driving experiences." },
  { id: 7, name: "Honda City", brand: "Honda", price: "₹12.00 Lakh", year: 2025, fuel: "Petrol", transmission: "CVT", mileage: "18 KM/L", seats: 5, color: "White", type: "Sedan", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200", description: "A sophisticated sedan with comfortable seating, elegant styling and refined performance." },
  { id: 8, name: "BMW 3 Series", brand: "BMW", price: "₹72.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "15 KM/L", seats: 5, color: "Blue", type: "Luxury", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200", description: "A luxury sports sedan combining dynamic performance, elegant design and premium interiors." },
  { id: 9, name: "Mercedes C-Class", brand: "Mercedes", price: "₹61.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "16 KM/L", seats: 5, color: "Black", type: "Luxury", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200", description: "An elegant luxury sedan featuring sophisticated technology and exceptional comfort." },
  { id: 10, name: "Audi A4", brand: "Audi", price: "₹46.00 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "Luxury", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200", description: "A premium sedan with refined engineering, modern styling and a comfortable cabin." },
  { id: 11, name: "Range Rover Evoque", brand: "Land Rover", price: "₹67.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "14 KM/L", seats: 5, color: "White", type: "Luxury", image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=1200", description: "A luxury SUV with distinctive styling, premium finishes and impressive road presence." },
  { id: 12, name: "Mahindra Thar", brand: "Mahindra", price: "₹11.50 Lakh", year: 2025, fuel: "Diesel", transmission: "Manual", mileage: "15 KM/L", seats: 4, color: "Green", type: "Off-Road", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "An iconic off-road SUV made for adventure, rough terrain and exciting journeys." },
  { id: 13, name: "Volkswagen Polo", brand: "Volkswagen", price: "₹8.00 Lakh", year: 2024, fuel: "Petrol", transmission: "Manual", mileage: "18 KM/L", seats: 5, color: "Red", type: "Hatchback", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200", description: "A sporty and practical hatchback with European styling and responsive handling." },
  { id: 14, name: "Skoda Slavia", brand: "Skoda", price: "₹10.50 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "19 KM/L", seats: 5, color: "Blue", type: "Sedan", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200", description: "A premium sedan offering elegant design, spacious interiors and enjoyable performance." },
  { id: 15, name: "Maruti Baleno", brand: "Maruti", price: "₹6.80 Lakh", year: 2025, fuel: "Petrol", transmission: "Manual", mileage: "22 KM/L", seats: 5, color: "Silver", type: "Hatchback", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200", description: "A practical premium hatchback with spacious interiors and efficient city performance." },
  { id: 16, name: "Kia Carens", brand: "Kia", price: "₹10.50 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "16 KM/L", seats: 7, color: "White", type: "MUV", image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200", description: "A spacious family MUV with flexible seating and comfortable long-distance driving." },
  { id: 17, name: "Hyundai Verna", brand: "Hyundai", price: "₹10.80 Lakh", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "18 KM/L", seats: 5, color: "Black", type: "Sedan", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200", description: "A contemporary sedan featuring futuristic styling, modern technology and refined comfort." },
  { id: 18, name: "Porsche 911", brand: "Porsche", price: "₹2.00 Crore", year: 2025, fuel: "Petrol", transmission: "Automatic", mileage: "10 KM/L", seats: 4, color: "Yellow", type: "Sports", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200", description: "An iconic sports car delivering exhilarating performance, precision handling and timeless design." },
  { id: 19, name: "Jeep Compass", brand: "Jeep", price: "₹18.00 Lakh", year: 2025, fuel: "Diesel", transmission: "Automatic", mileage: "17 KM/L", seats: 5, color: "Grey", type: "SUV", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200", description: "A premium SUV with robust construction, confident handling and comfortable interiors." },
  { id: 20, name: "Tesla Model 3", brand: "Tesla", price: "₹60.00 Lakh", year: 2025, fuel: "Electric", transmission: "Automatic", mileage: "500 KM/Charge", seats: 5, color: "White", type: "Electric", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200", description: "A futuristic electric sedan featuring advanced technology, impressive range and minimalist interiors." },
];

const brands = ["All", ...new Set(cars.map((car) => car.brand))];

const specifications = [
  { label: "Year", key: "year", icon: CalendarDays },
  { label: "Fuel", key: "fuel", icon: Fuel },
  { label: "Transmission", key: "transmission", icon: Cog },
  { label: "Mileage", key: "mileage", icon: Gauge },
  { label: "Seats", key: "seats", icon: Users },
  { label: "Color", key: "color", icon: Palette },
  { label: "Type", key: "type", icon: Car },
  { label: "Brand", key: "brand", icon: Tag },
];

export default function CarCard() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [search, setSearch] = useState("");
  const [activeBrand, setActiveBrand] = useState("All");
  const [showFilter, setShowFilter] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const filteredCars = cars.filter((car) => {
    const searchMatch =
      car.name.toLowerCase().includes(search.toLowerCase()) ||
      car.brand.toLowerCase().includes(search.toLowerCase());

    const brandMatch =
      activeBrand === "All" || car.brand === activeBrand;

    return searchMatch && brandMatch;
  });

  const closeModal = () => {
    setSelectedCar(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const bookingData = {
      carId: selectedCar.id,
      carName: selectedCar.name,
      carBrand: selectedCar.brand,
      carPrice: selectedCar.price,
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      pickupLocation: formData.get("pickupLocation"),
      pickupDate: formData.get("pickupDate"),
      returnDate: formData.get("returnDate"),
      message: formData.get("message"),
    };

    console.log("Booking Details:", bookingData);

    alert(`Thank you! Your enquiry for ${selectedCar.name} has been submitted.`);

    e.currentTarget.reset();
    setIsBookingOpen(false);
    setSelectedCar(null);
  };

  return (
    <section className="min-h-screen bg-[#f5f6fa] py-10">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-[#d99b00] font-bold text-sm uppercase tracking-widest">
            Our Collection
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111c3e] mt-2">
            Explore Our Cars
          </h2>

          <p className="text-gray-500 mt-2">
            Find your perfect car from our premium collection.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">

          <div className="relative flex-1">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search car or brand..."
              className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#e6a800] transition"
            />
          </div>

          <div className="relative md:w-64">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl px-5 py-4 font-semibold text-[#111c3e]"
            >
              {activeBrand === "All" ? "All Brands" : activeBrand}
              <ChevronDown size={19} />
            </button>

            {showFilter && (
              <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 z-20 p-2 max-h-64 overflow-y-auto">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => {
                      setActiveBrand(brand);
                      setShowFilter(false);
                    }}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-sm ${
                      activeBrand === brand
                        ? "bg-yellow-50 text-[#d99b00] font-bold"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {brand === "All" ? "All Brands" : brand}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Car Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <strong className="text-[#111c3e]">
              {filteredCars.length}
            </strong>{" "}
            Cars
          </p>
        </div>

        {/* Car Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  className="w-full h-52 object-cover rounded-t-2xl"
                />

                <span className="absolute top-4 left-4 bg-[#f3b500] text-[#111c3e] text-xs font-bold px-4 py-2 rounded-full">
                  {car.type}
                </span>
              </div>

              <div className="p-5">

                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#d99b00] font-bold">
                    {car.brand}
                  </span>

                  <span className="text-xs text-gray-400">
                    {car.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#111c3e] mt-2">
                  {car.name}
                </h3>

                <div className="grid grid-cols-2 gap-4 mt-5 py-5 border-y border-gray-100">
                  <CarFeature icon={Users} label="Seats" value={car.seats} />
                  <CarFeature icon={Fuel} label="Fuel" value={car.fuel} />
                  <CarFeature icon={Cog} label="Transmission" value={car.transmission} />
                  <CarFeature icon={Gauge} label="Mileage" value={car.mileage} />
                </div>

                <div className="flex justify-between items-center gap-2 mt-5">

                  <div>
                    <p className="text-xs text-gray-400">
                      Starting Price
                    </p>

                    <p className="text-lg font-extrabold text-[#111c3e] mt-1">
                      {car.price}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedCar(car)}
                    className="flex items-center gap-2 bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] px-4 py-3 rounded-xl text-sm font-bold transition"
                  >
                    Details <ArrowRight size={16} />
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* No Results */}
        {filteredCars.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <Car size={45} className="mx-auto text-gray-300" />

            <h3 className="text-xl font-bold mt-4">
              No Cars Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try another car name or brand.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveBrand("All");
              }}
              className="mt-4 text-[#d99b00] font-bold"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>

      {/* ================= CAR DETAILS MODAL ================= */}

      {selectedCar && !isBookingOpen && (
        <div
          className="fixed inset-0 z-[999] bg-[#111b3a]/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 lg:p-7"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-[1530px] bg-white rounded-2xl sm:rounded-[26px] max-h-[92vh] overflow-y-auto lg:overflow-visible shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* LEFT IMAGE */}
              <div className="relative min-h-[260px] sm:min-h-[350px] lg:min-h-[88vh]">
                <img
                  src={selectedCar.image}
                  alt={selectedCar.name}
                  className="absolute inset-0 w-full h-full object-cover rounded-t-2xl lg:rounded-l-[26px] lg:rounded-tr-none"
                />

                <span className="absolute top-5 left-5 sm:top-7 sm:left-7 bg-[#f3b500] text-[#111c3e] px-5 py-3 rounded-full text-sm font-extrabold">
                  {selectedCar.type}
                </span>
              </div>

              {/* RIGHT DETAILS */}
              <div className="relative bg-white rounded-b-2xl lg:rounded-r-[26px] lg:rounded-bl-none">

                <button
                  onClick={closeModal}
                  className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] flex items-center justify-center transition"
                  aria-label="Close modal"
                >
                  <X size={27} strokeWidth={2} />
                </button>

                <div className="p-5 sm:p-8 lg:p-10 xl:p-11 lg:max-h-[88vh] lg:overflow-y-auto">

                  <p className="text-[#d99b00] text-lg font-extrabold pr-16">
                    {selectedCar.brand}
                  </p>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#111c3e] mt-4 pr-10 leading-tight">
                    {selectedCar.name}
                  </h2>

                  <p className="text-gray-500 text-base sm:text-lg leading-8 mt-7">
                    {selectedCar.description}
                  </p>

                  {/* Specifications */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8">

                    {specifications.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.key}
                          className="flex items-center gap-4 bg-[#fffaf1] border border-[#f3e2c2] rounded-2xl px-4 py-5 sm:px-5 min-h-[88px]"
                        >
                          <Icon
                            size={25}
                            strokeWidth={1.8}
                            className="text-[#d99b00] shrink-0"
                          />

                          <div className="min-w-0">
                            <p className="text-sm text-gray-500">
                              {item.label}
                            </p>

                            <p className="text-base sm:text-lg font-extrabold text-[#111c3e] mt-1 break-words">
                              {selectedCar[item.key]}
                            </p>
                          </div>
                        </div>
                      );
                    })}

                  </div>

                  {/* Price and Enquiry */}
                  <div className="bg-[#111c3e] rounded-2xl p-5 sm:p-7 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                    <div>
                      <p className="text-gray-300 text-sm">
                        Price
                      </p>

                      <h3 className="text-3xl sm:text-4xl font-extrabold text-[#f3b500] mt-2">
                        {selectedCar.price}
                      </h3>

                      <p className="text-xs text-gray-400 mt-2">
                        Starting price
                      </p>
                    </div>

                    <button
                      onClick={() => setIsBookingOpen(true)}
                      className="flex items-center justify-center gap-3 bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] px-6 py-4 rounded-2xl font-extrabold text-base sm:text-lg whitespace-nowrap transition"
                    >
                      Enquire Now
                      <PhoneCall size={21} />
                    </button>

                  </div>

                  <p className="text-xs text-gray-400 mt-5 text-center">
                    *Price and specifications are sample listing data. Confirm with the dealer.
                  </p>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOOKING FORM SIDEBAR ================= */}

      {isBookingOpen && selectedCar && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-[1100] bg-black/50 backdrop-blur-sm"
            onClick={() => setIsBookingOpen(false)}
          />

          {/* Right Sidebar */}
          <div className="fixed top-0 right-0 h-full w-full sm:w-[430px] bg-white shadow-2xl z-[1101] transition-transform duration-300">

            <div className="h-full flex flex-col">

              {/* Sidebar Header */}
              <div className="bg-[#111c3e] text-white px-6 py-6 flex items-center justify-between">

                <div>
                  <p className="text-[#f3b500] text-xs font-bold uppercase tracking-widest">
                    AutoDrive
                  </p>

                  <h2 className="text-2xl font-extrabold mt-1">
                    Book Your Car
                  </h2>

                  <p className="text-gray-400 text-sm mt-1">
                    Fill in your details to enquire.
                  </p>
                </div>

                <button
                  onClick={() => setIsBookingOpen(false)}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-[#f3b500] hover:text-[#111c3e] transition"
                  aria-label="Close booking form"
                >
                  <X size={24} />
                </button>

              </div>

              {/* Booking Form */}
              <div className="flex-1 overflow-y-auto p-6">

                <form
                  onSubmit={handleBookingSubmit}
                  className="space-y-5"
                >

                  {/* Selected Vehicle */}
                  <div className="bg-[#fff9ed] border border-[#f3e2c2] rounded-xl p-4">

                    <div className="flex items-center gap-3">
                      <div className="bg-[#f3b500] p-3 rounded-lg text-[#111c3e]">
                        <Car size={22} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          Selected Vehicle
                        </p>

                        <h3 className="font-extrabold text-[#111c3e]">
                          {selectedCar.name}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          {selectedCar.brand} - {selectedCar.type}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-[#d99b00] mt-3">
                      {selectedCar.price}
                    </p>

                    <input
                      type="hidden"
                      name="carId"
                      value={selectedCar.id}
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Enter your full name"
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] transition"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] transition"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>

                    <div className="relative">
                      <PhoneCall
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="tel"
                        name="phone"
                        required
                        pattern="[0-9+\-\s()]{10,18}"
                        placeholder="Enter your phone number"
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] transition"
                      />
                    </div>
                  </div>

                  {/* Pickup Location */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pickup Location *
                    </label>

                    <div className="relative">
                      <MapPin
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="pickupLocation"
                        required
                        placeholder="Enter pickup location"
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] transition"
                      />
                    </div>
                  </div>

                  {/* Pickup and Return Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Pickup Date *
                      </label>

                      <input
                        type="date"
                        name="pickupDate"
                        required
                        min={today}
                        className="w-full px-3 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Return Date *
                      </label>

                      <input
                        type="date"
                        name="returnDate"
                        required
                        min={today}
                        className="w-full px-3 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] text-sm"
                      />
                    </div>

                  </div>

                  {/* Car Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Car Type
                    </label>

                    <input
                      type="text"
                      name="carType"
                      value={selectedCar.type}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none bg-gray-50 text-gray-600"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>

                    <div className="relative">
                      <MessageSquare
                        size={18}
                        className="absolute left-4 top-4 text-gray-400"
                      />

                      <textarea
                        name="message"
                        rows={3}
                        placeholder="Write your message..."
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#e6a800] resize-y"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#f3b500] hover:bg-[#dda400] text-[#111c3e] font-extrabold py-4 rounded-xl transition flex items-center justify-center gap-2"
                  >
                    Submit Enquiry
                    <ArrowRight size={19} />
                  </button>

                  <p className="text-xs text-gray-400 text-center pb-3">
                    Our team will contact you regarding your enquiry.
                  </p>

                </form>

              </div>
            </div>
          </div>
        </>
      )}

    </section>
  );
}

function CarFeature({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-[#fff8e9] text-[#d99b00] p-2 rounded-lg">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-bold text-[#111c3e]">
          {value}
        </p>
      </div>
    </div>
  );
}
