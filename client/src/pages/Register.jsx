import React, { useState, useEffect } from 'react'
import { MetaData } from '../components/MetaData'
import { AiOutlineMail, AiOutlineUnlock, AiOutlineEyeInvisible, AiOutlineEye } from 'react-icons/ai'
import { MdPermIdentity, MdOutlineFeaturedPlayList } from 'react-icons/md'
import { BsFileEarmarkText } from 'react-icons/bs'
import { CgProfile } from 'react-icons/cg'
import { Link, useNavigate } from 'react-router-dom'
import { TbLoader2 } from 'react-icons/tb'
import { registerUser } from '../actions/UserActions'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'



export const Register = () => {

  const { loading, isLogin } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [eyeTog, setEyeTog] = useState(false)

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skills, setSkills] = useState("");

  const [avatar, setAvatar] = useState("")
  const [avatarName, setAvatarName] = useState("")

  const [resume, setResume] = useState("")
  const [resumeName, setResumeName] = useState("")



  const avatarChange = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatar(reader.result);
          setAvatarName(e.target.files[0].name)
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  }

  const resumeChange = (e) => {
    if (e.target.name === "resume") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setResume(reader.result);
          setResumeName(e.target.files[0].name)
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  }


  const registerHandler = (e) => {
    e.preventDefault()

    const skillsArr = skills.split(",")
    const data = {
      name, email, password, avatar, resume,
      skills: skillsArr
    }

    dispatch(registerUser(data))

    setName("")
    setEmail("")
    setPassword("")
    setAvatar("")
    setAvatarName("")
    setResume("")
    setResumeName("")
    setSkills("")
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
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }
  };

  const inputClass = 'flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-purple-500/50 transition-colors';
  const inputFieldClass = 'outline-none bg-transparent w-full text-white placeholder:text-gray-500 text-sm';

  return (
    <>
      <MetaData title="Register" />
      <div className='bg-gray-950 min-h-screen pt-14 md:px-20 px-3 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '350px', height: '350px', top: '5%', left: '10%', opacity: 0.12 }} />
        <div className="orb-glow orb-blue" style={{ width: '300px', height: '300px', bottom: '10%', right: '10%', opacity: 0.08 }} />

        <div className='flex justify-center w-full items-start pt-6'>
          <motion.form
            onSubmit={registerHandler}
            className='flex flex-col md:w-[460px] w-full md:mx-0 mx-4 glass-card p-1'
            style={{ borderRadius: '16px' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            <div className='px-8 pt-6 pb-8 w-full flex flex-col gap-4'>
              <motion.div variants={itemVariants} className='text-center'>
                <p className='text-3xl font-bold'>
                  Create <span className='text-gradient'>Account</span>
                </p>
                <p className='text-gray-400 text-sm mt-1'>Join JobLane today</p>
              </motion.div>

              {/* Name */}
              <motion.div variants={itemVariants} className={inputClass}>
                <MdPermIdentity size={20} className='text-gray-400' />
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder='Full name' type="text" className={inputFieldClass} />
              </motion.div>

              {/* Email */}
              <motion.div variants={itemVariants} className={inputClass}>
                <AiOutlineMail size={20} className='text-gray-400' />
                <input value={email} onChange={(e) => setEmail(e.target.value)} required placeholder='Email address' type="email" className={inputFieldClass} />
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants} className={inputClass}>
                <AiOutlineUnlock size={20} className='text-gray-400' />
                <input value={password} onChange={(e) => setPassword(e.target.value)} required placeholder='Password' type={eyeTog ? "text" : "password"} className={inputFieldClass} />
                <div className='text-gray-400 cursor-pointer hover:text-white transition-colors'>
                  {eyeTog ?
                    <AiOutlineEye size={20} onClick={() => setEyeTog(!eyeTog)} /> :
                    <AiOutlineEyeInvisible size={20} onClick={() => setEyeTog(!eyeTog)} />
                  }
                </div>
              </motion.div>

              {/* Profile Pic */}
              <motion.div variants={itemVariants}>
                <div className={inputClass + ' cursor-pointer'}>
                  <div className='text-gray-400 flex-shrink-0'>
                    {avatar.length === 0 ? <CgProfile size={20} />
                      : <img src={avatar} className='w-8 h-8 rounded-full object-cover' alt="avatar" />
                    }
                  </div>
                  <label htmlFor='avatar' className='outline-none w-full cursor-pointer text-sm'>
                    {avatarName.length === 0 ? <span className='text-gray-500'>Select Profile Pic...</span>
                      : <span className='text-gray-300'>{avatarName}</span>}
                  </label>
                  <input id='avatar' name='avatar' required
                    onChange={avatarChange}
                    accept="image/*" type="file" className='hidden' />
                </div>
                <p className='text-gray-500 text-xs mt-1 pl-1'>Please select an image file</p>
              </motion.div>

              {/* Resume */}
              <motion.div variants={itemVariants}>
                <div className={inputClass + ' cursor-pointer'}>
                  <BsFileEarmarkText size={20} className='text-gray-400' />
                  <label className='outline-none w-full cursor-pointer text-sm' htmlFor="resume">
                    {resumeName.length === 0 ? <span className='text-gray-500'>Select Resume...</span>
                      : <span className='text-gray-300'>{resumeName}</span>}
                  </label>
                  <input required
                    onChange={resumeChange}
                    id='resume' name='resume' accept="image/*" type="file" className='hidden' />
                </div>
                <p className='text-gray-500 text-xs mt-1 pl-1'>Please select an image file</p>
              </motion.div>

              {/* Skills */}
              <motion.div variants={itemVariants} className={inputClass} style={{ alignItems: 'flex-start' }}>
                <MdOutlineFeaturedPlayList size={20} className='text-gray-400 mt-1' />
                <textarea value={skills} onChange={(e) => setSkills(e.target.value)} placeholder='Skills (comma separated)' className={inputFieldClass + ' resize-none min-h-[60px]'} />
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  disabled={loading}
                  className='btn-gradient w-full py-3 flex justify-center items-center font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed'
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? <TbLoader2 className='animate-spin' size={24} /> : "Create Account"}
                </motion.button>
              </motion.div>

              <motion.div variants={itemVariants} className='text-center text-sm'>
                <p className='text-gray-400'>
                  Already have an account?{' '}
                  <Link to="/login" className='text-purple-400 hover:text-purple-300 transition-colors font-medium'>
                    Login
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
