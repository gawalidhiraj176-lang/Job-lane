import React, { useEffect, useState } from 'react'
import { MetaData } from '../components/MetaData'
import { AiOutlineMail, AiOutlineUnlock, AiOutlineEyeInvisible, AiOutlineEye } from 'react-icons/ai'
import { Link, useNavigate } from 'react-router-dom'
import { TbLoader2 } from 'react-icons/tb'
import { loginUser } from '../actions/UserActions'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'

export const Login = () => {

  const { loading, isLogin } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [eyeTog, setEyeTog] = useState(false)


  const loginHandler = (e) => {
    e.preventDefault()
    const data = { email, password }
    dispatch(loginUser(data))
    setEmail("")
    setPassword("")
  }

  useEffect(() => {
    if (isLogin) {
      navigate("/")
    }
  }, [isLogin])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <>
      <MetaData title="Login" />
      <div className='bg-gray-950 min-h-screen pt-14 md:px-20 px-3 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '350px', height: '350px', top: '10%', right: '20%', opacity: 0.12 }} />
        <div className="orb-glow orb-pink" style={{ width: '250px', height: '250px', bottom: '20%', left: '15%', opacity: 0.08 }} />

        <div className='flex justify-center w-full items-start pt-14'>
          <motion.form
            onSubmit={loginHandler}
            className='flex flex-col md:w-[420px] w-full md:mx-0 mx-4 glass-card p-1'
            style={{ borderRadius: '16px' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className='px-8 py-8 w-full flex flex-col gap-5'>
              <motion.div variants={itemVariants} className='text-center'>
                <p className='text-3xl font-bold'>
                  Welcome <span className='text-gradient'>Back</span>
                </p>
                <p className='text-gray-400 text-sm mt-1'>Sign in to your account</p>
              </motion.div>

              <motion.div variants={itemVariants} className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-purple-500/50 transition-colors'>
                <AiOutlineMail size={20} className='text-gray-400' />
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                  placeholder='Email address'
                  type="email"
                  className='outline-none bg-transparent w-full text-white placeholder:text-gray-500 text-sm'
                />
              </motion.div>

              <motion.div variants={itemVariants} className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-purple-500/50 transition-colors'>
                <AiOutlineUnlock size={20} className='text-gray-400' />
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                  placeholder='Password'
                  type={eyeTog ? "text" : "password"}
                  className='outline-none bg-transparent w-full text-white placeholder:text-gray-500 text-sm'
                />
                <div className='text-gray-400 cursor-pointer hover:text-white transition-colors'>
                  {eyeTog ?
                    <AiOutlineEye size={20} onClick={() => setEyeTog(!eyeTog)} /> :
                    <AiOutlineEyeInvisible size={20} onClick={() => setEyeTog(!eyeTog)} />
                  }
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  disabled={loading || !email || !password}
                  className='btn-gradient w-full py-3 flex justify-center items-center font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? <TbLoader2 className='animate-spin' size={24} /> : "Sign In"}
                </motion.button>
              </motion.div>

              <motion.div variants={itemVariants} className='text-center text-sm'>
                <p className='text-gray-400'>
                  Don't have an account?{' '}
                  <Link to="/register" className='text-purple-400 hover:text-purple-300 transition-colors font-medium'>
                    Register
                  </Link>
                </p>
              </motion.div>
            </div>
          </motion.form>
        </div>
      </div>
    </>
  )
}