import React from 'react'
import { MetaData } from '../components/MetaData'
import { useSelector } from 'react-redux'
import { Loader } from '../components/Loader'
import { Link } from 'react-router-dom'
import { useDisclosure } from '@mantine/hooks';
import { Modal } from '@mantine/core';
import { motion } from 'framer-motion'



export const MyProfile = () => {

  const { loading, me } = useSelector(state => state.user)
  const [opened, { open, close }] = useDisclosure(false);

  const convertDateFormat = (inputDate) => {
    const parts = inputDate.split('-');
    if (parts.length !== 3) {
      return "Invalid date format";
    }
    const day = parts[2];
    const month = parts[1];
    const year = parts[0];
    return `${day}-${month}-${year}`;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
  };

  const actionButtons = [
    { label: 'My Resume', action: open, isButton: true },
    { label: 'My Applications', to: '/applied' },
    { label: 'Saved Jobs', to: '/saved' },
    { label: 'Change Password', to: '/changePassword' },
    { label: 'Delete Account', to: '/deleteAccount', danger: true }
  ];

  return (
    <>
      <MetaData title="My Profile" />
      <div className='bg-gray-950 min-h-screen pt-14 md:px-20 px-3 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '350px', height: '350px', top: '5%', right: '10%', opacity: 0.1 }} />
        <div className="orb-glow orb-pink" style={{ width: '250px', height: '250px', bottom: '20%', left: '5%', opacity: 0.06 }} />

        {
          loading ? <Loader /> :
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className='text-left text-3xl pl-4 md:pt-6 pt-3'>
                <span className='font-bold titleT'>
                  My <span className='text-gradient'>Profile</span>
                </span>
              </motion.div>

              <div className='flex md:flex-row md:gap-12 flex-col md:justify-around justify-center items-top md:pt-12 min-h-[90vh]'>

                {/* Avatar Section */}
                <motion.div variants={itemVariants} className='md:w-1/2 w-full md:pb-0 pt-16 md:pt-10 gap-8 flex flex-col justify-start items-center'>
                  <motion.div
                    className='w-64 h-64 rounded-full overflow-hidden glass-card p-1'
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <img src={me.avatar.url} className='rounded-full w-full h-full object-cover' alt="Profile" />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link to="/editProfile" className='btn-gradient px-10 py-2.5 rounded-xl font-semibold inline-block'>
                      Edit Profile
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Info Section */}
                <div className='md:w-1/2 w-full md:px-0 px-4 pb-20 md:pt-4 pt-8'>
                  <motion.div
                    className='flex flex-col md:gap-5 gap-6'
                    variants={containerVariants}
                  >
                    {[
                      { label: 'Full Name', value: me.name },
                      { label: 'Email', value: me.email },
                      { label: 'Joined On', value: me.createdAt ? convertDateFormat(me.createdAt.substr(0, 10)) : '' }
                    ].map((item, i) => (
                      <motion.div key={i} variants={itemVariants} className='glass-card p-4 rounded-xl'>
                        <p className='text-sm text-gray-400 uppercase tracking-wider font-medium'>{item.label}</p>
                        <p className='text-lg pt-1 font-medium'>{item.value}</p>
                      </motion.div>
                    ))}

                    <motion.div variants={itemVariants} className='glass-card p-4 rounded-xl'>
                      <p className='text-sm text-gray-400 uppercase tracking-wider font-medium'>Skills</p>
                      <div className='text-lg pt-2 flex flex-wrap gap-2'>
                        {me.skills.map((skill, i) => (
                          <span key={i} className='px-3 py-1 rounded-full text-xs font-semibold' style={{ background: 'var(--gradient-accent)', color: '#000' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div variants={itemVariants} className='flex flex-wrap gap-3 pt-4'>
                      {actionButtons.map((btn, i) => (
                        btn.isButton ? (
                          <motion.button
                            key={i}
                            onClick={btn.action}
                            className='blueCol font-medium px-6 py-2 rounded-lg text-sm'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            {btn.label}
                          </motion.button>
                        ) : (
                          <motion.div key={i} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            <Link
                              to={btn.to}
                              className={`inline-block font-medium px-6 py-2 rounded-lg text-sm ${btn.danger
                                ? 'bg-red-600/20 border border-red-500/30 text-red-400 hover:bg-red-600/30'
                                : 'blueCol'
                                }`}
                            >
                              {btn.label}
                            </Link>
                          </motion.div>
                        )
                      ))}
                    </motion.div>

                  </motion.div>
                </div>

                <Modal opened={opened} onClose={close} title="Resume" centered size="lg"
                  styles={{
                    content: { background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(255,255,255,0.08)' },
                    header: { background: 'transparent', color: 'white' },
                    title: { color: 'white', fontWeight: 600 },
                    close: { color: 'white' }
                  }}
                >
                  <div>
                    <img src={me.resume.url} className='w-full h-full rounded-lg' alt="Resume" />
                  </div>
                </Modal>

              </div>
            </motion.div>
        }
      </div>
    </>
  )
}
