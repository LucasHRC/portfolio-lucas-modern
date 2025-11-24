import { motion } from 'framer-motion'

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative"
      >
        <div className="w-16 h-16 bg-navy-900 rounded-full opacity-20" />
        <div className="absolute inset-0 w-16 h-16 bg-navy-900 rounded-full animate-ping" />
      </motion.div>
    </div>
  )
}

