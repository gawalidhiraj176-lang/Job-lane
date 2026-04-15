import React from 'react'
import { motion } from 'framer-motion'

export const Loader = () => {
    return (
        <div className='flex flex-col justify-center items-center min-h-[60vh] gap-4'>
            <motion.div
                className='flex gap-3'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className='w-4 h-4 rounded-full'
                        style={{ background: 'var(--gradient-primary)' }}
                        animate={{
                            y: [0, -20, 0],
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5]
                        }}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: [0.4, 0, 0.2, 1]
                        }}
                    />
                ))}
            </motion.div>
            <motion.p
                className='text-gray-400 text-sm font-medium'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Loading...
            </motion.p>
        </div>
    )
}
