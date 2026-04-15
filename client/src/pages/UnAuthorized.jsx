import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MetaData } from "../components/MetaData";

function UnAuthorized() {
    return (
        <>
            <MetaData title="Unauthorized" />
            <main className="flex flex-col items-center justify-center min-h-screen bg-gray-950 px-4 py-20 relative overflow-hidden">

                {/* Background glow */}
                <div className="orb-glow orb-pink" style={{ width: '300px', height: '300px', top: '20%', right: '20%', opacity: 0.1 }} />

                <motion.div
                    className="flex flex-col items-center text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.h1
                        className="text-[7rem] md:text-[10rem] font-black leading-none titleT"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <span className='text-gradient-accent'>403</span>
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-semibold text-white mt-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        Access Denied
                    </motion.p>

                    <motion.p
                        className="text-gray-400 mt-4 max-w-md text-base leading-relaxed"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        You don't have permission to access this page.
                        Please login with the appropriate credentials.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="mt-8 flex gap-3"
                    >
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link to="/" className="btn-gradient px-8 py-3 rounded-xl font-semibold text-white inline-block">
                                Go Home
                            </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link to="/login" className="glass-card px-8 py-3 rounded-xl font-semibold text-white inline-block hover:border-purple-500/30">
                                Login
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </main>
        </>
    )
}

export default UnAuthorized;