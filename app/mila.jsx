// // 'use client';

// // import { useState } from 'react';

// // const RestaurantLandingPage = () => {
// //   const [isMenuOpen, setIsMenuOpen] = useState(false);

// //   const menuItems = [
// //     {
// //       id: 1,
// //       title: "Truffle Burrata",
// //       description: "Creamy burrata with black truffle, heirloom tomatoes, and aged balsamic reduction",
// //       price: "$32",
// //       image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     },
// //     {
// //       id: 2,
// //       title: "Wagyu Beef Carpaccio",
// //       description: "A5 Japanese wagyu with wild arugula, parmesan reggiano, and truffle oil",
// //       price: "$48",
// //       image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     },
// //     {
// //       id: 3,
// //       title: "Lobster Thermidor",
// //       description: "Maine lobster with gruyère, cognac cream, and herb crust",
// //       price: "$62",
// //       image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     },
// //     {
// //       id: 4,
// //       title: "Saffron Risotto",
// //       description: "Arborio rice with porcini mushrooms, white truffle, and 24-month parmesan",
// //       price: "$38",
// //       image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     },
// //     {
// //       id: 5,
// //       title: "Chocolate Soufflé",
// //       description: "Valrhona dark chocolate soufflé with grand marnier crème anglaise",
// //       price: "$24",
// //       image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     },
// //     {
// //       id: 6,
// //       title: "Caviar Service",
// //       description: "Royal beluga caviar with blinis, crème fraîche, and traditional accompaniments",
// //       price: "$185",
// //       image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //     }
// //   ];

// //   const navLinks = [
// //     { name: "Home", href: "#home" },
// //     { name: "About", href: "#about" },
// //     { name: "Menu", href: "#menu" },
// //     { name: "Gallery", href: "#gallery" },
// //     { name: "Events", href: "#events" },
// //     { name: "Contact", href: "#contact" }
// //   ];

// //   const sections = [
// //     { id: 'home', title: 'Home', bgImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
// //     { id: 'about', title: 'About Us', bgImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
// //     { id: 'menu', title: 'Our Menu', bgImage: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
// //     { id: 'gallery', title: 'Gallery', bgImage: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
// //     { id: 'events', title: 'Events', bgImage: 'https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' },
// //     { id: 'contact', title: 'Contact', bgImage: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' }
// //   ];

// //   return (
// //     <div className="min-h-screen bg-black">
// //       {/* Sticky Blue Navbar - MILA Miami Style */}
// //       <nav className="fixed top-0 left-0 w-full z-50 bg-blue-900/90 backdrop-blur-md border-b border-blue-800/50">
// //         <div className="container mx-auto px-6 py-4">
// //           <div className="flex items-center justify-between">
// //             {/* Logo */}
// //             <div className="text-2xl font-bold tracking-tight text-white">
// //               <span className="text-white">MILA</span>
// //               <span className="text-amber-400">.</span>
// //             </div>

// //             {/* Desktop Navigation */}
// //             <div className="hidden md:flex items-center space-x-8">
// //               {navLinks.map((link) => (
// //                 <a
// //                   key={link.name}
// //                   href={`#${link.href}`}
// //                   className="text-white/90 hover:text-amber-300 transition-colors duration-300 font-medium tracking-wide text-sm uppercase relative group"
// //                 >
// //                   {link.name}
// //                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
// //                 </a>
// //               ))}
// //               <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/30">
// //                 RESERVE
// //               </button>
// //             </div>

// //             {/* Mobile Menu Button */}
// //             <button
// //               className="md:hidden text-white"
// //               onClick={() => setIsMenuOpen(!isMenuOpen)}
// //             >
// //               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                 {isMenuOpen ? (
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //                 ) : (
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
// //                 )}
// //               </svg>
// //             </button>
// //           </div>

// //           {/* Mobile Navigation */}
// //           {isMenuOpen && (
// //             <div className="md:hidden mt-4 pb-4">
// //               <div className="flex flex-col space-y-4">
// //                 {navLinks.map((link) => (
// //                   <a
// //                     key={link.name}
// //                     href={`#${link.href}`}
// //                     className="text-white hover:text-amber-300 transition-colors duration-300 font-medium tracking-wide text-sm uppercase py-2 border-b border-blue-800/50"
// //                     onClick={() => setIsMenuOpen(false)}
// //                   >
// //                     {link.name}
// //                   </a>
// //                 ))}
// //                 <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 mt-4">
// //                   RESERVE
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </nav>

// //       {/* Section 1: Home/Hero */}
// //       <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
// //         <div 
// //           className="absolute inset-0 bg-cover bg-center bg-fixed"
// //           style={{
// //             backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
// //           }}
// //         />
        
// //         <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-20">
// //           <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tighter">
// //             MILA
// //           </h1>
// //           <div className="h-1 w-32 bg-amber-400 mx-auto mb-8"></div>
// //           <p className="text-2xl sm:text-3xl md:text-4xl text-gray-200 mb-12 max-w-3xl mx-auto font-light tracking-wider">
// //             MEDITERRANEAN • MIAMI
// //           </p>
// //           <div className="flex flex-col sm:flex-row gap-6 justify-center">
// //             <button className="bg-transparent border-2 border-white hover:border-amber-400 text-white hover:text-amber-400 px-12 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase">
// //               View Menu
// //             </button>
// //             <button className="bg-amber-500 hover:bg-amber-600 text-white px-12 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase">
// //               Book Table
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 2: About Us */}
// //       <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
// //         <div 
// //           className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
// //           style={{
// //             backgroundImage: 'url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
// //           }}
// //         />
        
// //         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24">
// //           <div className="max-w-4xl mx-auto">
// //             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-8 text-center tracking-tight">
// //               OUR STORY
// //             </h2>
// //             <div className="h-1 w-24 bg-amber-400 mx-auto mb-12"></div>
            
// //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
// //               <div>
// //                 <p className="text-gray-300 text-lg leading-relaxed mb-6">
// //                   Nestled in the heart of Miami, MILA offers an unparalleled Mediterranean dining experience. 
// //                   Our philosophy is simple: exceptional ingredients, expert craftsmanship, and an unforgettable ambiance.
// //                 </p>
// //                 <p className="text-gray-300 text-lg leading-relaxed mb-8">
// //                   Chef Elena Rodriguez brings her Michelin-starred expertise to every dish, creating a symphony 
// //                   of flavors that celebrate the Mediterranean coast with a contemporary twist.
// //                 </p>
// //                 <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-10 py-3 rounded-none font-semibold tracking-wider transition-all duration-300">
// //                   LEARN MORE
// //                 </button>
// //               </div>
// //               <div className="relative">
// //                 <div className="aspect-square overflow-hidden">
// //                   <img 
// //                     src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
// //                     alt="Restaurant Interior"
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //                 <div className="absolute -bottom-6 -right-6 bg-amber-400 text-black p-6 w-48 h-48 flex items-center justify-center text-center">
// //                   <div>
// //                     <div className="text-4xl font-bold">10+</div>
// //                     <div className="text-sm font-semibold tracking-wider">YEARS EXPERIENCE</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 3: Menu */}
// //       <section id="menu" className="relative min-h-screen py-24 bg-black">
// //         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-16">
// //             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
// //               SIGNATURE DISHES
// //             </h2>
// //             <div className="h-1 w-24 bg-amber-400 mx-auto mb-8"></div>
// //             <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light">
// //               Crafted with passion and premium ingredients
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
// //             {menuItems.map((item) => (
// //               <div
// //                 key={item.id}
// //                 className="group bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-amber-400/50 transition-all duration-500 transform hover:-translate-y-2"
// //               >
// //                 <div className="relative h-64 overflow-hidden">
// //                   <img 
// //                     src={item.image}
// //                     alt={item.title}
// //                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
// //                   />
// //                   <div className="absolute top-4 right-4 bg-amber-400 text-black px-4 py-2 font-bold">
// //                     {item.price}
// //                   </div>
// //                 </div>
// //                 <div className="p-6">
// //                   <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
// //                     {item.title}
// //                   </h3>
// //                   <p className="text-gray-400 text-lg leading-relaxed mb-4">
// //                     {item.description}
// //                   </p>
// //                   <button className="text-amber-400 hover:text-amber-300 font-semibold text-lg transition-colors duration-300 flex items-center gap-2">
// //                     <span>ORDER NOW</span>
// //                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
// //                     </svg>
// //                   </button>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           <div className="text-center mt-16">
// //             <button className="bg-amber-500 hover:bg-amber-600 text-white px-16 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase">
// //               VIEW FULL MENU
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 4: Gallery */}
// //       <section id="gallery" className="relative min-h-screen py-24 bg-black overflow-hidden">
// //         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-16">
// //             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
// //               GALLERY
// //             </h2>
// //             <div className="h-1 w-24 bg-amber-400 mx-auto mb-8"></div>
// //             <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light">
// //               Experience our world through our lens
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
// //             {[1,2,3,4,5,6,7,8].map((i) => (
// //               <div key={i} className="relative overflow-hidden group">
// //                 <img 
// //                   src={`https://images.unsplash.com/photo-1559${57000+i}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
// //                   alt={`Gallery ${i}`}
// //                   className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
// //                 />
// //                 <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
// //                   <span className="text-white text-lg font-semibold">VIEW PHOTO</span>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 5: Events */}
// //       <section id="events" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
// //         <div 
// //           className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
// //           style={{
// //             backgroundImage: 'url("https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
// //           }}
// //         />
        
// //         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24">
// //           <div className="max-w-6xl mx-auto">
// //             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-12 text-center tracking-tight">
// //               PRIVATE EVENTS
// //             </h2>
            
// //             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
// //               {[
// //                 { title: "WEDDINGS", desc: "Celebrate your special day in luxury" },
// //                 { title: "CORPORATE", desc: "Host your business events with style" },
// //                 { title: "PARTIES", desc: "Private celebrations for any occasion" }
// //               ].map((event, index) => (
// //                 <div key={index} className="bg-gray-900/80 border border-gray-800 p-8 hover:border-amber-400 transition-all duration-300 group">
// //                   <div className="text-amber-400 text-4xl mb-4">☆</div>
// //                   <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
// //                     {event.title}
// //                   </h3>
// //                   <p className="text-gray-400 text-lg mb-6">
// //                     {event.desc}
// //                   </p>
// //                   <button className="border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-6 py-2 transition-all duration-300">
// //                     INQUIRE
// //                   </button>
// //                 </div>
// //               ))}
// //             </div>

// //             <div className="mt-16 text-center">
// //               <div className="inline-block bg-gray-900/80 border border-gray-800 p-12 max-w-2xl">
// //                 <h3 className="text-3xl font-bold text-white mb-6">RESERVATIONS</h3>
// //                 <p className="text-gray-400 text-xl mb-8">
// //                   For bookings and private events, please contact our events team
// //                 </p>
// //                 <div className="text-amber-400 text-2xl font-bold mb-2">(305) 123-4567</div>
// //                 <div className="text-gray-400">events@mila-miami.com</div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 6: Contact */}
// //       <section id="contact" className="relative min-h-screen py-24 bg-black">
// //         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="max-w-6xl mx-auto">
// //             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-12 text-center tracking-tight">
// //               CONTACT US
// //             </h2>
            
// //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
// //               <div>
// //                 <div className="mb-8">
// //                   <h3 className="text-2xl font-bold text-amber-400 mb-4">LOCATION</h3>
// //                   <p className="text-gray-400 text-lg">
// //                     123 Ocean Drive<br />
// //                     Miami Beach, FL 33139<br />
// //                     United States
// //                   </p>
// //                 </div>
                
// //                 <div className="mb-8">
// //                   <h3 className="text-2xl font-bold text-amber-400 mb-4">HOURS</h3>
// //                   <p className="text-gray-400 text-lg">
// //                     Monday - Thursday: 6PM - 11PM<br />
// //                     Friday - Saturday: 6PM - 12AM<br />
// //                     Sunday: 5PM - 10PM
// //                   </p>
// //                 </div>
                
// //                 <div className="mb-8">
// //                   <h3 className="text-2xl font-bold text-amber-400 mb-4">CONTACT</h3>
// //                   <p className="text-gray-400 text-lg">
// //                     Phone: (305) 123-4567<br />
// //                     Email: info@mila-miami.com<br />
// //                     Reservations: reserve@mila-miami.com
// //                   </p>
// //                 </div>
// //               </div>
              
// //               <div className="bg-gray-900 border border-gray-800 p-8">
// //                 <h3 className="text-2xl font-bold text-white mb-6">SEND US A MESSAGE</h3>
// //                 <form className="space-y-6">
// //                   <div>
// //                     <input 
// //                       type="text" 
// //                       placeholder="Your Name"
// //                       className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors"
// //                     />
// //                   </div>
// //                   <div>
// //                     <input 
// //                       type="email" 
// //                       placeholder="Your Email"
// //                       className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors"
// //                     />
// //                   </div>
// //                   <div>
// //                     <textarea 
// //                       placeholder="Your Message"
// //                       rows="4"
// //                       className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400 transition-colors"
// //                     />
// //                   </div>
// //                   <button 
// //                     type="submit"
// //                     className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-3 font-semibold tracking-wider transition-all duration-300 w-full"
// //                   >
// //                     SEND MESSAGE
// //                   </button>
// //                 </form>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer className="bg-blue-900 border-t border-blue-800 py-12">
// //         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center">
// //             <div className="text-3xl font-bold text-white mb-6">
// //               MILA<span className="text-amber-400">.</span>
// //             </div>
            
// //             <div className="flex justify-center space-x-8 mb-8">
// //               {['Instagram', 'Facebook', 'Twitter', 'TripAdvisor'].map((social) => (
// //                 <a 
// //                   key={social}
// //                   href="#" 
// //                   className="text-gray-300 hover:text-amber-400 transition-colors duration-300 text-sm uppercase tracking-wider"
// //                 >
// //                   {social}
// //                 </a>
// //               ))}
// //             </div>
            
// //             <div className="border-t border-blue-800 pt-8">
// //               <p className="text-gray-400 text-sm">
// //                 © {new Date().getFullYear()} MILA Miami. All rights reserved.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default RestaurantLandingPage;
















// 'use client';

// import { useState } from 'react';

// const RestaurantLandingPage = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

//   const menuItems = [
//     {
//       id: 1,
//       title: "Truffle Burrata",
//       description: "Creamy burrata with black truffle, heirloom tomatoes, and aged balsamic reduction",
//       price: "$32",
//       image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     },
//     {
//       id: 2,
//       title: "Wagyu Beef Carpaccio",
//       description: "A5 Japanese wagyu with wild arugula, parmesan reggiano, and truffle oil",
//       price: "$48",
//       image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     },
//     {
//       id: 3,
//       title: "Lobster Thermidor",
//       description: "Maine lobster with gruyère, cognac cream, and herb crust",
//       price: "$62",
//       image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     },
//     {
//       id: 4,
//       title: "Saffron Risotto",
//       description: "Arborio rice with porcini mushrooms, white truffle, and 24-month parmesan",
//       price: "$38",
//       image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     },
//     {
//       id: 5,
//       title: "Chocolate Soufflé",
//       description: "Valrhona dark chocolate soufflé with grand marnier crème anglaise",
//       price: "$24",
//       image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     },
//     {
//       id: 6,
//       title: "Caviar Service",
//       description: "Royal beluga caviar with blinis, crème fraîche, and traditional accompaniments",
//       price: "$185",
//       image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//     }
//   ];

//   const galleryImages = [
//     "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//     "https://images.unsplash.com/photo-1564759224907-65b945ff167e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
//   ];

//   const navLinks = [
//     { name: "Home", href: "home" },
//     { name: "About", href: "about" },
//     { name: "Menu", href: "menu" },
//     { name: "Gallery", href: "gallery" },
//     { name: "Events", href: "events" },
//     { name: "Contact", href: "contact" },
//   ];

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setActiveSection(sectionId);
//       setIsMenuOpen(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* White Glassmorphism Navbar */}
//       <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             {/* Logo */}
//             <div className="text-2xl font-bold tracking-tight">
//               <span className="text-gray-900">MILA</span>
//               <span className="text-amber-500">.</span>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-10">
//               {navLinks.map((link) => (
//                 <button
//                   key={link.name}
//                   onClick={() => scrollToSection(link.href)}
//                   className={`font-medium tracking-wide text-sm uppercase transition-all duration-300 relative group ${
//                     activeSection === link.href 
//                       ? 'text-amber-500 font-semibold' 
//                       : 'text-gray-700 hover:text-amber-500'
//                   }`}
//                 >
//                   {link.name}
//                   <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
//                     activeSection === link.href 
//                       ? 'w-full bg-amber-500' 
//                       : 'w-0 group-hover:w-full bg-amber-500'
//                   }`}></span>
//                 </button>
//               ))}
//               <button 
//                 onClick={() => setIsLoginModalOpen(true)}
//                 className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-gray-900/30"
//               >
//                 LOGIN
//               </button>
//               <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/30">
//                 RESERVE
//               </button>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="md:hidden text-gray-700"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 {isMenuOpen ? (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 ) : (
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//                 )}
//               </svg>
//             </button>
//           </div>

//           {/* Mobile Navigation */}
//           {isMenuOpen && (
//             <div className="md:hidden mt-4 pb-4 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
//               <div className="flex flex-col space-y-3">
//                 {navLinks.map((link) => (
//                   <button
//                     key={link.name}
//                     onClick={() => scrollToSection(link.href)}
//                     className={`font-medium tracking-wide text-sm uppercase py-3 px-4 rounded-lg transition-colors ${
//                       activeSection === link.href 
//                         ? 'bg-amber-50 text-amber-600' 
//                         : 'text-gray-700 hover:bg-gray-100'
//                     }`}
//                   >
//                     {link.name}
//                   </button>
//                 ))}
//                 <div className="grid grid-cols-2 gap-3 pt-2">
//                   <button 
//                     onClick={() => setIsLoginModalOpen(true)}
//                     className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-full font-medium tracking-wide transition-all duration-300"
//                   >
//                     LOGIN
//                   </button>
//                   <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full font-medium tracking-wide transition-all duration-300">
//                     RESERVE
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Section 1: Home/Hero - Full Image Background */}
//       <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
//         <div 
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
//           }}
//         />
        
//         <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-20">
//           <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tighter font-serif">
//             MILA
//           </h1>
//           <div className="h-1 w-32 bg-amber-400 mx-auto mb-8"></div>
//           <p className="text-2xl sm:text-3xl md:text-4xl text-gray-200 mb-12 max-w-3xl mx-auto font-light tracking-wider font-sans">
//             MEDITERRANEAN • MIAMI
//           </p>
//           <div className="flex flex-col sm:flex-row gap-6 justify-center">
//             <button 
//               onClick={() => scrollToSection('menu')}
//               className="bg-transparent border-2 border-white hover:border-amber-400 text-white hover:text-amber-400 px-12 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase font-sans"
//             >
//               View Menu
//             </button>
//             <button className="bg-amber-500 hover:bg-amber-600 text-white px-12 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase font-sans">
//               Book Table
//             </button>
//           </div>
//         </div>

//         {/* Scroll Indicator */}
//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <button 
//             onClick={() => scrollToSection('about')}
//             className="text-white hover:text-amber-400 transition-colors"
//           >
//             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//             </svg>
//           </button>
//         </div>
//       </section>

//       {/* Section 2: About Us - Cream Background */}
//       <section id="about" className="relative min-h-screen py-24 bg-amber-50">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="text-center mb-16">
//               <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight font-serif">
//                 OUR STORY
//               </h2>
//               <div className="h-1 w-24 bg-amber-500 mx-auto mb-12"></div>
//             </div>
            
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//               <div>
//                 <p className="text-gray-700 text-lg leading-relaxed mb-6 font-sans">
//                   Nestled in the heart of Miami, MILA offers an unparalleled Mediterranean dining experience. 
//                   Our philosophy is simple: exceptional ingredients, expert craftsmanship, and an unforgettable ambiance.
//                 </p>
//                 <p className="text-gray-700 text-lg leading-relaxed mb-8 font-sans">
//                   Chef Elena Rodriguez brings her Michelin-starred expertise to every dish, creating a symphony 
//                   of flavors that celebrate the Mediterranean coast with a contemporary twist. Our restaurant 
//                   features hand-picked ingredients from local artisans and international suppliers.
//                 </p>
//                 <div className="grid grid-cols-2 gap-6 mb-8">
//                   {[
//                     { number: "10+", label: "Years Experience" },
//                     { number: "50+", label: "Signature Dishes" },
//                     { number: "500+", label: "Wine Selection" },
//                     { number: "1000+", label: "Happy Customers" }
//                   ].map((stat, index) => (
//                     <div key={index} className="text-center">
//                       <div className="text-3xl font-bold text-amber-600 mb-2">{stat.number}</div>
//                       <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
//                     </div>
//                   ))}
//                 </div>
//                 <button className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white px-10 py-3 rounded-none font-semibold tracking-wider transition-all duration-300 font-sans">
//                   LEARN MORE
//                 </button>
//               </div>
//               <div className="relative">
//                 <div className="aspect-square overflow-hidden rounded-lg shadow-2xl">
//                   <img 
//                     src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
//                     alt="Restaurant Interior"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="absolute -bottom-6 -right-6 bg-white p-8 w-56 h-56 flex flex-col items-center justify-center text-center shadow-xl rounded-lg">
//                   <div className="text-amber-500 text-4xl mb-2">⭐</div>
//                   <div className="text-xl font-bold text-gray-900">Michelin Star</div>
//                   <div className="text-gray-600 text-sm mt-1">2023 Award Winner</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section 3: Menu - Image Background */}
//       <section id="menu" className="relative min-h-screen py-24 overflow-hidden">
//         <div 
//           className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10"
//           style={{
//             backgroundImage: 'url("https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
//           }}
//         />
        
//         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight font-serif">
//               OUR MENU
//             </h2>
//             <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
//             <p className="text-gray-700 text-xl max-w-2xl mx-auto font-light font-sans">
//               Crafted with passion and premium ingredients
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
//             {menuItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 shadow-lg"
//               >
//                 <div className="relative h-64 overflow-hidden">
//                   <img 
//                     src={item.image}
//                     alt={item.title}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                   />
//                   <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 font-bold shadow-lg">
//                     {item.price}
//                   </div>
//                 </div>
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-500 transition-colors duration-300 font-serif">
//                     {item.title}
//                   </h3>
//                   <p className="text-gray-600 text-lg leading-relaxed mb-6 font-sans">
//                     {item.description}
//                   </p>
//                   <div className="flex items-center justify-between">
//                     <button className="text-amber-500 hover:text-amber-600 font-semibold text-lg transition-colors duration-300 flex items-center gap-2 font-sans">
//                       <span>ADD TO CART</span>
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                       </svg>
//                     </button>
//                     <span className="text-gray-400 text-sm font-medium">15-20 min</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-20">
//             <button className="bg-gray-900 hover:bg-black text-white px-20 py-4 rounded-none font-semibold tracking-wider text-lg transition-all duration-300 transform hover:scale-105 uppercase font-sans shadow-xl">
//               VIEW COMPLETE MENU
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Section 4: Gallery - Cream Background */}
//       <section id="gallery" className="relative min-h-screen py-24 bg-amber-50">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-20">
//             <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight font-serif">
//               GALLERY
//             </h2>
//             <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
//             <p className="text-gray-700 text-xl max-w-2xl mx-auto font-light font-sans">
//               Experience our world through our lens
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {galleryImages.map((image, index) => (
//               <div key={index} className="relative overflow-hidden group rounded-xl shadow-lg">
//                 <img 
//                   src={image}
//                   alt={`Gallery ${index + 1}`}
//                   className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
//                   <span className="text-white text-lg font-semibold">VIEW PHOTO</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-16">
//             <div className="inline-flex items-center gap-4 text-gray-700">
//               <span className="h-px w-12 bg-gray-400"></span>
//               <span className="font-medium font-sans">SCROLL FOR MORE</span>
//               <span className="h-px w-12 bg-gray-400"></span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section 5: Events - Image Background */}
//       <section id="events" className="relative min-h-screen py-24 overflow-hidden">
//         <div 
//           className="absolute inset-0 bg-cover bg-center bg-fixed"
//           style={{
//             backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
//           }}
//         />
        
//         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="text-center mb-20">
//               <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-8 tracking-tight font-serif">
//                 PRIVATE EVENTS
//               </h2>
//               <div className="h-1 w-24 bg-amber-400 mx-auto mb-8"></div>
//             </div>
            
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
//               {[
//                 { 
//                   title: "WEDDINGS", 
//                   desc: "Celebrate your special day in luxury",
//                   icon: "💍"
//                 },
//                 { 
//                   title: "CORPORATE", 
//                   desc: "Host your business events with style",
//                   icon: "🏢"
//                 },
//                 { 
//                   title: "CELEBRATIONS", 
//                   desc: "Private parties for any occasion",
//                   icon: "🎉"
//                 }
//               ].map((event, index) => (
//                 <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 p-10 hover:border-amber-400 transition-all duration-500 group hover:bg-white/20 rounded-2xl">
//                   <div className="text-5xl mb-6">{event.icon}</div>
//                   <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-300 transition-colors duration-300 font-serif">
//                     {event.title}
//                   </h3>
//                   <p className="text-gray-300 text-lg mb-8 font-sans">
//                     {event.desc}
//                   </p>
//                   <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-white px-8 py-3 transition-all duration-300 font-sans font-medium">
//                     INQUIRE NOW
//                   </button>
//                 </div>
//               ))}
//             </div>

//             <div className="text-center">
//               <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 p-12 max-w-3xl rounded-2xl">
//                 <h3 className="text-3xl font-bold text-white mb-6 font-serif">MAKE A RESERVATION</h3>
//                 <p className="text-gray-300 text-xl mb-8 font-sans">
//                   For bookings and private events, contact our dedicated team
//                 </p>
//                 <div className="text-amber-300 text-3xl font-bold mb-2 font-serif">(305) 123-4567</div>
//                 <div className="text-gray-300 font-sans">events@mila-miami.com</div>
//                 <button className="mt-8 bg-amber-500 hover:bg-amber-600 text-white px-12 py-4 rounded-none font-semibold tracking-wider transition-all duration-300 transform hover:scale-105 uppercase font-sans">
//                   BOOK ONLINE
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section 6: Contact - Cream Background */}
//       <section id="contact" className="relative min-h-screen py-24 bg-amber-50">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="max-w-6xl mx-auto">
//             <div className="text-center mb-20">
//               <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight font-serif">
//                 CONTACT US
//               </h2>
//               <div className="h-1 w-24 bg-amber-500 mx-auto mb-8"></div>
//             </div>
            
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//               {/* Contact Info */}
//               <div className="space-y-10">
//                 <div>
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">LOCATION</h3>
//                   <p className="text-gray-700 text-lg font-sans">
//                     123 Ocean Drive<br />
//                     Miami Beach, FL 33139<br />
//                     United States
//                   </p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">HOURS</h3>
//                   <p className="text-gray-700 text-lg font-sans">
//                     Monday - Thursday: 6PM - 11PM<br />
//                     Friday - Saturday: 6PM - 12AM<br />
//                     Sunday: 5PM - 10PM
//                   </p>
//                 </div>
                
//                 <div>
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">CONTACT INFO</h3>
//                   <p className="text-gray-700 text-lg font-sans">
//                     📞 (305) 123-4567<br />
//                     📧 info@mila-miami.com<br />
//                     📧 reserve@mila-miami.com
//                   </p>
//                 </div>
//               </div>
              
//               {/* Contact Form */}
//               <div className="lg:col-span-2">
//                 <div className="bg-white border border-gray-200 p-10 rounded-2xl shadow-xl">
//                   <h3 className="text-3xl font-bold text-gray-900 mb-8 font-serif">SEND US A MESSAGE</h3>
//                   <form className="space-y-8">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                       <div>
//                         <label className="block text-gray-700 mb-3 font-medium font-sans">Your Name</label>
//                         <input 
//                           type="text" 
//                           placeholder="John Doe"
//                           className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-gray-700 mb-3 font-medium font-sans">Your Email</label>
//                         <input 
//                           type="email" 
//                           placeholder="john@example.com"
//                           className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-gray-700 mb-3 font-medium font-sans">Subject</label>
//                       <input 
//                         type="text" 
//                         placeholder="How can we help you?"
//                         className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-gray-700 mb-3 font-medium font-sans">Your Message</label>
//                       <textarea 
//                         placeholder="Write your message here..."
//                         rows={6}
//                         className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                       />
//                     </div>
//                     <button 
//                       type="submit"
//                       className="bg-amber-500 hover:bg-amber-600 text-white px-12 py-4 rounded-lg font-semibold tracking-wider transition-all duration-300 transform hover:scale-105 w-full font-sans shadow-lg"
//                     >
//                       SEND MESSAGE
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-16">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <div className="text-4xl font-bold mb-8 font-serif">
//               MILA<span className="text-amber-400">.</span>
//             </div>
            
//             <div className="flex flex-wrap justify-center gap-10 mb-12">
//               {['Instagram', 'Facebook', 'Twitter', 'YouTube', 'TripAdvisor'].map((social) => (
//                 <a 
//                   key={social}
//                   href="#" 
//                   className="text-gray-300 hover:text-amber-400 transition-colors duration-300 text-lg uppercase tracking-wider font-sans"
//                 >
//                   {social}
//                 </a>
//               ))}
//             </div>
            
//             <div className="border-t border-gray-800 pt-12">
//               <p className="text-gray-400 text-lg font-sans">
//                 © {new Date().getFullYear()} MILA Miami. All rights reserved. | 
//                 <a href="#" className="hover:text-amber-400 ml-2 mr-2 transition-colors duration-300">Privacy Policy</a> | 
//                 <a href="#" className="hover:text-amber-400 ml-2 transition-colors duration-300">Terms of Service</a>
//               </p>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Modern Login Modal */}
//       {isLoginModalOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
//             <div className="p-8">
//               <div className="flex justify-between items-center mb-8">
//                 <h3 className="text-2xl font-bold text-gray-900 font-serif">Welcome Back</h3>
//                 <button 
//                   onClick={() => setIsLoginModalOpen(false)}
//                   className="text-gray-400 hover:text-gray-600 transition-colors"
//                 >
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>
              
//               <form className="space-y-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2 font-medium font-sans">Email Address</label>
//                   <input 
//                     type="email" 
//                     placeholder="your@email.com"
//                     className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 mb-2 font-medium font-sans">Password</label>
//                   <input 
//                     type="password" 
//                     placeholder="••••••••"
//                     className="w-full bg-gray-50 border border-gray-300 text-gray-900 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-sans"
//                   />
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <label className="flex items-center">
//                     <input type="checkbox" className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500" />
//                     <span className="ml-2 text-gray-700 text-sm font-sans">Remember me</span>
//                   </label>
//                   <a href="#" className="text-amber-500 hover:text-amber-600 text-sm font-medium font-sans">Forgot password?</a>
//                 </div>
                
//                 <button 
//                   type="submit"
//                   className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-[1.02] font-sans"
//                 >
//                   SIGN IN
//                 </button>
                
//                 <div className="text-center text-gray-500 text-sm font-sans">
//                   Don't have an account?{' '}
//                   <a href="#" className="text-amber-500 hover:text-amber-600 font-medium">Sign up</a>
//                 </div>
//               </form>
              
//               <div className="mt-8 pt-8 border-t border-gray-200">
//                 <p className="text-center text-gray-600 text-sm font-sans mb-4">Or continue with</p>
//                 <div className="grid grid-cols-2 gap-3">
//                   <button className="flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-700 py-2 px-4 rounded-lg transition-colors font-sans">
//                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.666-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.787-1.013 1.326-2.429 1.17-3.83-1.13.052-2.492.769-3.299 1.729-.715.819-1.326 2.117-1.156 3.351 1.236.091 2.495-.637 3.285-1.25z" />
//                     </svg>
//                     Apple
//                   </button>
//                   <button className="flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-700 py-2 px-4 rounded-lg transition-colors font-sans">
//                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M12.244 4c.534.003 1.87.016 3.29.073 1.431.062 2.857.22 3.697.418.75.18 1.815.615 2.449 1.181.639.571 1.325 1.509 1.531 2.541.149.745.153 1.745.153 2.745 0 2.287-.011 4.572-.011 6.859 0 1.4-.007 2.803-.004 3.203.003.268-.025.671-.396.671-.376 0-.577-.257-.697-.622-.247-.75-.529-1.349-.867-1.969-.781-1.439-1.983-2.01-3.365-2.207-1.765-.251-3.448.004-4.197.004-.75 0-1.965-.238-2.898-.589-1.312-.496-2.517-1.5-3.15-2.757-.529-1.054-.669-2.203-.669-3.354 0-1.585.341-3.138 1.138-4.537.885-1.561 2.347-2.538 4.077-2.538 1.729 0 3.192.977 4.077 2.538.797 1.399 1.138 2.952 1.138 4.537 0 1.151-.14 2.3-.669 3.354-.264.527-.586 1.016-.98 1.457-.277.307-.579.586-.896.839-.235.189-.476.366-.726.53-.135.089-.274.171-.416.246-.14.074-.285.141-.432.201-.147.06-.298.113-.451.158-.153.045-.31.082-.467.112-.157.03-.317.053-.479.068-.162.015-.327.023-.493.023s-.331-.008-.493-.023c-.162-.015-.322-.038-.479-.068-.157-.03-.314-.067-.467-.112-.153-.045-.304-.098-.451-.158-.147-.06-.292-.127-.432-.201-.142-.075-.281-.157-.416-.246-.25-.164-.491-.341-.726-.53-.317-.253-.619-.532-.896-.839-.394-.441-.716-.93-.98-1.457-.529-1.054-.669-2.203-.669-3.354 0-1.585.341-3.138 1.138-4.537.885-1.561 2.347-2.538 4.077-2.538z" />
//                     </svg>
//                     Google
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // export default RestaurantLandingPage;