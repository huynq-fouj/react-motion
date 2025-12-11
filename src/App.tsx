import { motion } from 'motion/react'

function App() {

  return (
    <div className="w-full h-svh flex items-center justify-center">
      <motion.div
        className="size-24 rounded-lg bg-teal-900 mx-auto"
        whileHover={{ scale: 1.25, rotate: 0, transition: { duration: 0.2 } }}
        whileTap={{ scale: 0.95 }}
        animate={{
          rotate: 360,
          transition: {
            repeat: Infinity,
            ease:'linear',
            duration: 2
          }
        }}
      ></motion.div>
    </div>
  )
}

export default App
