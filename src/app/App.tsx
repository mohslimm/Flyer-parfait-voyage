import { memo } from 'react'
import { motion } from 'framer-motion'

const VARIANTS = {
  container: { animate: { transition: { staggerChildren: 0.08 } } },
  item: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  }
}

export const App = memo(() => {
  return (
    <motion.div 
      variants={VARIANTS.container} 
      initial="initial" 
      animate="animate"
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div variants={VARIANTS.item} className="text-center">
        <h1 className="text-4xl italic text-gold-500 mb-4">Parfait Voyage</h1>
        <p className="text-text-muted">L'interface est en cours de construction.</p>
      </motion.div>
    </motion.div>
  )
})

App.displayName = 'App'
