import { motion } from 'motion/react';

export default function BackgroundOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#0f172a] text-[#F0F0FF]">
      {/* Background Coordinate Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage: `
            linear-gradient(rgba(147, 51, 234, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 51, 234, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Soft blurred glowing orbs from Frosted Glass HTML template, decorated with slow Framer Motion actions */}
      <motion.div 
        className="absolute w-[550px] h-[550px] rounded-full blur-[120px] bg-indigo-600/25"
        style={{ top: '-150px', left: '-100px' }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div 
        className="absolute w-[650px] h-[650px] rounded-full blur-[140px] bg-purple-600/15"
        style={{ bottom: '-200px', right: '-120px' }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div 
        className="absolute w-[350px] h-[350px] rounded-full blur-[100px] bg-blue-500/15"
        style={{ top: '35%', left: '40%' }}
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -45, 25, 0],
          scale: [1, 1.08, 0.92, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
