import ReactLenis, { useLenis } from 'lenis/react'
import { motion } from 'motion/react'
import ParallaxText from './components/ParallaxText'

function App() {

  const lenis = useLenis((lenis) => {
    console.log(lenis)
  })

  return (
    <>
      <ReactLenis root/>
      <div className='bg-gray-950'>
        <div className="container px-4 mx-auto text-pink-500 flex flex-col">
          <motion.div animate={{
            opacity: [0, 100, 0],
            transition: {
              repeat: Infinity,
              duration: 3
            }
          }} className="fixed bottom-4 w-full pointer-events-none flex justify-center">SCROLL DOWN</motion.div>
          <div className="w-full h-svh flex items-center justify-center gap-10">
            <h3 className="text-5xl w-max">Demo framer motion</h3>
            <motion.div
              className="size-24 rounded-lg bg-pink-500"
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
          <div className="flex flex-col justify-center overflow-hidden pb-44">
            <ParallaxText baseVelocity={-5}>Framer Motion</ParallaxText>
            <ParallaxText baseVelocity={5}>Scroll velocity</ParallaxText>
          </div>
          <section className='flex pb-96'>
            <h2 className='text-[64px] font-bold'>Demo</h2>
          </section>
          <section className='flex justify-end'>
            <h2 className='text-[64px] font-bold'>Scroll</h2>
          </section>
          <section className='flex pb-96'>
            <h2 className='text-[64px] font-bold'>Vertical</h2>
          </section>
          <section className='flex justify-end'>
            <h2 className='text-[64px] font-bold'>With</h2>
          </section>
          <section className='flex pb-96'>
            <h2 className='text-[64px] font-bold'>Lenis</h2>
          </section>
          <section className='flex justify-end'>
            <h2 className='text-[64px] font-bold'>See</h2>
          </section>
          <section className='flex pb-96'>
            <h2 className='text-[64px] font-bold'>The</h2>
          </section>
          <section className='flex justify-end'>
            <h2 className='text-[64px] font-bold'>Momentum</h2>
          </section>
          <section className='flex pb-96'>
            <h2 className='text-[64px] font-bold'>Animation</h2>
          </section>
        </div>
      </div>
    </>
  )
}

export default App
