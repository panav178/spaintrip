import { motion } from 'framer-motion';
import { MapPin, Sun, Plane } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=2070&auto=format&fit=crop" 
            alt="Spain Background" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-3xl md:text-5xl mb-6 font-light tracking-widest uppercase">Happy Anniversary</p>
            <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6">Spain Awaits</h1>
          </motion.div>
        </div>
        <div className="absolute bottom-10 w-full flex justify-center animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-scroll"></div>
          </div>
        </div>
      </header>

      {/* Intro Text */}
      <section className="py-20 px-6 md:px-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-spain-red mb-8">Two Destinations, One Amazing Trip</h2>
        <p className="text-lg text-stone-600 leading-relaxed mb-12">
          I have planned a perfect mix of relaxation, adventure, and culture for us.
          <br />
          Let's revive and make some more memories.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto items-center">
          <div className="rounded-xl overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/images/mom_dad_2_new.jpg" 
              alt="Us in Spain" 
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg h-64 md:h-80 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/images/mom_dad_2.jpg" 
              alt="Us in Spain" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Destinations Split */}
      <div className="grid md:grid-cols-2 min-h-[80vh]">
        {/* Ibiza - First */}
        <div className="relative group overflow-hidden h-full min-h-[50vh]">
          <img 
            src="https://images.unsplash.com/photo-1563789031959-4c02bcb41319?q=80&w=1974&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-50"
            alt="Ibiza"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
            <h2 className="text-4xl font-serif mb-2">Ibiza</h2>
            <p className="text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
              Crystal Waters, Sunsets, & Relaxation
            </p>
          </div>
        </div>

        {/* Barcelona - Second */}
        <div className="relative group overflow-hidden h-full min-h-[50vh]">
          <img 
            src="https://images.unsplash.com/photo-1583422409516-2895a77efded?q=80&w=2070&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-50"
            alt="Barcelona"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
            <h2 className="text-4xl font-serif mb-2">Barcelona</h2>
            <p className="text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
              Gaudí, Tapas, & Gothic Streets
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Itinerary */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif mb-4 text-stone-800">Our Itinerary</h2>
            <div className="w-24 h-1 bg-spain-yellow mx-auto"></div>
          </div>

          {/* Ibiza Days */}
          <div className="mb-20">
            <h3 className="text-2xl font-serif text-spain-blue mb-8 flex items-center gap-3">
              <Sun className="w-6 h-6" /> Part 1: Ibiza Highlights
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <ItineraryItem 
                day="Day 1" 
                title="Touchdown in Paradise"
                description="Land in Ibiza. Check into the luxurious Ushuaia / Core Hotel. Relax and enjoy your first island dinner at Mitch's Bar."
                image="/images/day1.jpg"
              />
              <ItineraryItem 
                day="Day 2" 
                title="Sunsets & San Antoni"
                description="Explore San Antoni, go karting, and catch the breathtaking sunset at Cala d'Hort overlooking Es Vedra."
                image="/images/day2.png"
              />
              <ItineraryItem 
                day="Day 3" 
                title="Old Town & Night Kayak"
                description="Wander the historic streets of Ibiza Town and the castle. End the day with a magical sunset kayaking experience."
                image="/images/day3.jpg"
              />
              <ItineraryItem 
                day="Day 4" 
                title="Formentera Day Trip"
                description="Ferry to the pristine island of Formentera. Bike to La Mola lighthouse and snorkel in crystal clear waters at Ses Illetes."
                image="/images/day4.jpg"
              />
              <ItineraryItem 
                day="Day 5" 
                title="Pure Relaxation"
                description="A day to unwind at the hotel beach club or explore local hidden gems. Dinner at Vinitus."
                image="/images/day5.jpg"
              />
            </div>
          </div>

          {/* Flight Transition */}
          <div className="flex justify-center my-12 text-stone-400">
            <Plane className="w-12 h-12 rotate-90" />
          </div>

          {/* Barcelona Days */}
          <div className="mb-20">
            <h3 className="text-2xl font-serif text-spain-blue mb-8 flex items-center gap-3">
              <MapPin className="w-6 h-6" /> Part 2: Barcelona Highlights
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <ItineraryItem 
                day="Day 6" 
                title="Hola Barcelona & Park Guell"
                description="Fly to Barcelona. Check into Seventy Hotel. Afternoon stroll through the whimsical Park Guell and sunset views from Bunkers del Carmel."
                image="/images/day6.webp"
              />
              <ItineraryItem 
                day="Day 7" 
                title="Gothic Quarter & History"
                description="Walk through the Arc de Triomf, Ciutadella Park, and the Gothic Quarter. Visit the Picasso Museum and the famous Boqueria Market."
                image="/images/day7.png"
              />
              <ItineraryItem 
                day="Day 8" 
                title="Sacred Mountain: Montserrat"
                description="Day trip to the stunning Benedictine monk mountain retreat of Montserrat for spectacular views and history."
                image="/images/day8.jpg"
              />
              <ItineraryItem 
                day="Day 9" 
                title="Gaudí's Masterpieces"
                description="Immerse yourself in modernism with visits to Casa Batlló and Casa Milà (La Pedrera)."
                image="/images/day9.jpg"
              />
              <ItineraryItem 
                day="Day 10" 
                title="The Icon: Sagrada Familia"
                description="Step inside the breathtaking Basílica de la Sagrada Familia. A perfect finale to the architectural wonders."
                image="/images/day10.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map / Hotels Section */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-4xl mx-auto px-6">
           <h2 className="text-3xl font-serif text-center mb-12">Our Stay</h2>
           <div className="grid md:grid-cols-2 gap-8">
             <HotelCard 
               name="Ushuaia / Core Hotel" 
               location="Ibiza" 
               features={["Beachfront", "Iconic Pool", "Luxury Suites"]}
               image="/images/ushuaia_airview_2-1920x1219.jpg"
             />
             <HotelCard 
               name="Seventy Barcelona" 
               location="Barcelona" 
               features={["Modern Luxury", "Near Paseo de Gracia", "Spa & Pool"]}
               image="/images/seventy-habs-3658.jpg.webp"
             />
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-spain-blue text-white py-12 text-center">
        <p className="font-serif text-2xl mb-4">Disfruta el viaje!</p>
        <p className="text-sm opacity-70">Created with love for you.</p>
      </footer>
    </div>
  )
}

function ItineraryItem({ day, title, description, image }: { day: string, title: string, description: string, image: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-stone-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-6">
        <span className="text-spain-red font-bold text-sm tracking-wider uppercase">{day}</span>
        <h4 className="text-xl font-serif font-bold mt-2 mb-3">{title}</h4>
        <p className="text-stone-600 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

function HotelCard({ name, location, features, image }: { name: string, location: string, features: string[], image: string }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-md flex flex-col">
      <div className="h-56 rounded-lg overflow-hidden mb-4">
         <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-serif font-bold">{name}</h3>
      <p className="text-stone-500 text-sm mb-3 flex items-center gap-1"><MapPin size={14}/> {location}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {features.map((f, i) => (
          <span key={i} className="bg-stone-100 text-stone-600 text-xs px-2 py-1 rounded-full">{f}</span>
        ))}
      </div>
    </div>
  )
}

export default App;
