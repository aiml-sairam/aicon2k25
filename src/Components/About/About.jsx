import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ScratchCard from "react-scratchcard-v2";

const DEBUG_MODE = false;
const images = [
  "/about1.webp",
  "/about6.webp",
  "/about3.webp",
  "/about4.webp",
  "/about5.webp",
  "/about7.webp",
];

export default function About() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-start min-h-screen w-full bg-black">
      {/* Slider Section */}
      <div className="relative w-[92%] md:w-[85%] h-[85vh] mt-10 rounded-2xl shadow-2xl overflow-hidden ">
        {/* Background Images */}
        <div className="absolute inset-0">
          {images.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt={`slide-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === current ? 1 : 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ))}
        </div>

        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        /* Text Container */
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute bottom-8 left-6 text-white space-y-2"
          >
            <h1 className="text-xl md:text-2xl font-regular uppercase tracking-widest leading-snug">
              Department of CSE (AIML)
            </h1>
            <p className="text-sm md:text-sm leading-relaxed text-gray-200 max-w-2xl mb-2">
              The Department of Computer Science and Engineering with a
              specialization in Artificial Intelligence and Machine Learning at
              Sri Sairam Engineering College is dedicated to nurturing innovative
              thinkers and problem solvers. With a robust curriculum blending
              theory and practical applications, the department prepares students
              to lead in the ever-evolving landscape of AI and ML.
            </p>
            <a
              href="https://aiml.sairam.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 mt-2 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-md text-sm font-medium"
              >
                Explore
              </motion.button>
            </a>
          </motion.div>
              </div>

              /* AICON'25 Card Section */
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center min-h-screen w-full mt-16"
          >

            <div className="w-[92%] md:w-[85%] bg-black rounded-2xl shadow-[0_0_40px_rgba(220,38,38,0.8)] overflow-hidden flex flex-col md:flex-row min-h-[28rem]">
              {/* Image Left */}
              <div className="md:w-1/2 w-full h-64 md:h-auto flex items-center justify-center">
            <img
              src="/aicon.webp"
              alt="AICON'25"
              className="w-full h-full object-contain"
            />
              </div>

              {/* Text Right */}
            <div className="md:w-1/2 w-full p-8 flex flex-col justify-center text-white">
              <h2 className="text-2xl md:text-3xl font-regular uppercase tracking-widest mb-4">
                AICON'25
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-300">
                AICON'25 marks the standalone symposium exclusively organized by
                the Department of CSE (AIML) at Sri Sairam Engineering College.
                This flagship event is set to bring together brilliant minds,
                industry experts, and enthusiastic learners to explore the
                frontiers of Artificial Intelligence and Machine Learning. With
                technical talks, innovative competitions, and engaging workshops,
                AICON'25 is designed to inspire and empower the next generation of
                AI innovators.
              </p>
            </div>
          </div>
        </motion.div>

      {/* Staff Coordinators Section */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="w-full mt-16 flex flex-col items-center mb-10"
>
  {/* Title */}
  <h2 className="text-3xl md:text-4xl text-white font-regular uppercase tracking-widest mb-8">
    Staff Coordinators
  </h2>

  {/* Staff Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-[92%] md:w-[60%]">
    {[
      { name: "Dr E. Priya", subtitle: "Professor and HOD - CSE(AIML)", img: "/staffcoordinators/hod.webp" },
      { name: "Ms. T. Bharathi", subtitle: "Assistant Professor", img: "/staffcoordinators/bharathimam.webp" },
    ].map((member, index) => (
      <motion.div
        key={index}
        whileHover={{ scale: 1.05 }}
        className="flex flex-col items-center text-center group"
      >
        <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
          <img
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="mt-4 text-white text-base md:text-lg font-medium">
          {member.name}
        </h3>
        <hr className="w-8 border-t-2 border-red-600 my-1" />
        <p className="text-gray-300 text-sm">{member.subtitle}</p>
      </motion.div>
    ))}
  </div>
</motion.div>

{/* Core Team Section */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="w-full mt-16 flex flex-col items-center mb-10"
>
  {/* Title */}
  <h2 className="text-3xl md:text-4xl text-white font-regular uppercase tracking-widest mb-8">
    Core Team
  </h2>

  {/* Team Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-[92%] md:w-[85%]">
    {[
      { name: "Atshaya S", subtitle: "Third Year", img: "/coreteam/atshaya.webp" },
      { name: "Gengaraj P", subtitle: "Third Year", img: "/coreteam/gengaraj.webp" },
      { name: "Mirudhula Devi N", subtitle: "Third Year", img: "/coreteam/mirudhula.webp" },
      { name: "Shailendra K R S", subtitle: "Third Year", img: "/coreteam/shail.webp" },
      { name: "Bharathwaj S", subtitle: "Fourth Year", img: "/coreteam/bhawaj.webp" },
      { name: "Amathul Rifa A", subtitle: "Fourth Year", img: "/coreteam/rifa.webp" },
      { name: "Sakthi Sree P", subtitle: "Fourth Year", img: "/coreteam/sak.webp" },
      { name: "Madhumitha D", subtitle: "Fourth Year", img: "/coreteam/me.webp" },
      { name: "Sachin M P", subtitle: "Fourth Year", img: "/coreteam/sachin.webp" },
      { name: "Dinesh Kumar E", subtitle: "Fourth Year", img: "/coreteam/dinesh.webp" },
      { name: "Jayachandiran K", subtitle: "Fourth Year", img: "/coreteam/jaya.webp", isSpecial: true },
      { name: "Venkat Dronadula", subtitle: "Fourth Year", img: "/coreteam/venkat.webp" },
    ].map((member, index) => {
      // Special easter egg logic for Jayachandiran
      if (member.isSpecial) {
        const currentUnixTime = Math.floor(Date.now() / 1000);
        const targetUnixTime = 1756139400;

        // Debug mode: always show easter egg, otherwise use time-based logic
        const showEasterEgg = DEBUG_MODE || (currentUnixTime >= targetUnixTime);

        if (showEasterEgg) {
          // Show scratch card (easter egg)
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
                <div className="w-full h-full">
                  <ScratchCard
                    width={192} // Match md:w-48 (192px)
                    height={192} // Match md:h-48 (192px)
                    image="/coreteam/jaya-new.webp"
                    finishPercent={20}
                    onComplete={() => {}}
                    brushSize={20}
                    fadeOutOnComplete={false}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <div 
                      style={{ 
                        width: '192px', 
                        height: '192px',
                        backgroundImage: 'url(/coreteam/zoho.webp)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                  </ScratchCard>
                </div>
              </div>
              <h3 className="mt-4 text-white text-base md:text-lg font-medium">
                {member.name}
              </h3>
              <hr className="w-8 border-t-2 border-red-600 my-1" />
              <p className="text-gray-300 text-sm">{member.subtitle}</p>
            </motion.div>
          );
        } else {
          // Show old image before target time
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
                <img
                  src="/coreteam/jaya-old.webp"
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-white text-base md:text-lg font-medium">
                {member.name}
              </h3>
              <hr className="w-8 border-t-2 border-red-600 my-1" />
              <p className="text-gray-300 text-sm">{member.subtitle}</p>
            </motion.div>
          );
        }
      }
      
      // Regular member display
      return (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center text-center group"
        >
          <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="mt-4 text-white text-base md:text-lg font-medium">
            {member.name}
          </h3>
          <hr className="w-8 border-t-2 border-red-600 my-1" />
          <p className="text-gray-300 text-sm">{member.subtitle}</p>
        </motion.div>
      );
    })}
  </div>
</motion.div>
{/* Media Team Section */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="w-full mt-16 flex flex-col items-center mb-10"
>
  {/* Title */}
  <h2 className="text-3xl md:text-4xl text-white font-regular uppercase tracking-widest mb-8">
    Media Team
  </h2>

  {/* Media Team Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-[92%] md:w-[60%]">
    {[
      { name: "Reena Devi P", subtitle: "Third Year", img: "/mediateam/reena.webp" },
      { name: "Devadharshan S", subtitle: "Third Year", img: "/mediateam/deva.webp" },
    ].map((member, index) => (
      <motion.div
        key={index}
        whileHover={{ scale: 1.05 }}
        className="flex flex-col items-center text-center group"
      >
        <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
          <img
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="mt-4 text-white text-base md:text-lg font-medium">
          {member.name}
        </h3>
        <hr className="w-8 border-t-2 border-red-600 my-1" />
        <p className="text-gray-300 text-sm">{member.subtitle}</p>
      </motion.div>
    ))}
  </div>
</motion.div>

{/* Event Coordinators Section */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="w-full mt-16 flex flex-col items-center mb-10"
>
  {/* Title */}
  <h2 className="text-3xl md:text-4xl text-white font-regular uppercase tracking-widest mb-8">
    Event Coordinators
  </h2>

  {/* Event Coordinators Grid - Evenly spaced rows */}
  <div className="w-[92%] md:w-[85%] space-y-8">
    {/* First Row - 6 items evenly spaced */}
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-items-center">
      {[
        { name: "Nikil M", subtitle: "Third Year", img: "/eventcoordinators/nikil.webp" },
        { name: "Abirami S", subtitle: "Third Year", img: "/eventcoordinators/abirami.webp" },
        { name: "Sanjai Kumar K S", subtitle: "Third Year", img: "/eventcoordinators/sanjai.webp" },
        { name: "Muthu Selvi N", subtitle: "Third Year", img: "/eventcoordinators/muthu.webp" },
        { name: "Muthukumaran S", subtitle: "Third Year", img: "/eventcoordinators/muthukumaran.webp" },
        { name: "Avighnaa Thirumaran", subtitle: "Third Year", img: "/eventcoordinators/avighnaa.webp" },
      ].map((member, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center text-center group"
        >
          <div className="relative w-32 h-32 md:w-36 md:h-36 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="mt-2 md:mt-4 text-white text-sm md:text-base font-medium">
            {member.name}
          </h3>
          <hr className="w-6 border-t-2 border-red-600 my-1" />
          <p className="text-gray-300 text-xs md:text-sm">{member.subtitle}</p>
        </motion.div>
      ))}
    </div>

    {/* Second Row - 5 items evenly spaced with proper spacing */}
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-items-center max-w-5xl mx-auto">
      {[
        { name: "Vijay Srinivas R V", subtitle: "Third Year", img: "/eventcoordinators/vijay.webp" },
        { name: "Ranjith Kumar S", subtitle: "Third Year", img: "/eventcoordinators/ranjith.webp" },
        { name: "Praveen V", subtitle: "Third Year", img: "/eventcoordinators/praveen.webp" },
        { name: "Dafne Francina J", subtitle: "Third Year", img: "/eventcoordinators/dafne.webp" },
        { name: "Sankari R V", subtitle: "Third Year", img: "/eventcoordinators/sankari.webp" },
      ].map((member, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center text-center group"
        >
          <div className="relative w-32 h-32 md:w-36 md:h-36 overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.8)]">
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="mt-2 md:mt-4 text-white text-sm md:text-base font-medium">
            {member.name}
          </h3>
          <hr className="w-6 border-t-2 border-red-600 my-1" />
          <p className="text-gray-300 text-xs md:text-sm">{member.subtitle}</p>
        </motion.div>
      ))}
    </div>
  </div>
</motion.div>

    </div>
  );
}
