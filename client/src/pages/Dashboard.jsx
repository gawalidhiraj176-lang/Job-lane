import React, { useEffect, useState } from 'react'
import { MetaData } from '../components/MetaData'
import { Sidebar } from '../components/Sidebar'
import { RxCross1 } from 'react-icons/rx'
import { useDispatch, useSelector } from 'react-redux'
import { getAllJobsAdmin, getAllUsersAdmin, getAllAppAdmin } from '../actions/AdminActions'
import CountUp from 'react-countup';
import { BarChart } from '../components/Chart'
import { Loader } from '../components/Loader'
import { motion } from 'framer-motion'
import { HiUsers, HiBriefcase, HiDocumentText } from 'react-icons/hi'

export const Dashboard = () => {

  const [sideTog, setSideTog] = useState(false);
  const dispatch = useDispatch();

  const { loading, allJobs, allApplications, allUsers } = useSelector(state => state.admin);

  useEffect(() => {
    dispatch(getAllJobsAdmin());
    dispatch(getAllUsersAdmin());
    dispatch(getAllAppAdmin());
  }, []);

  const stats = [
    {
      label: 'Users',
      value: allUsers && allUsers.length,
      icon: HiUsers,
      gradient: 'linear-gradient(135deg, #6C3AFF 0%, #A855F7 100%)',
      glow: 'rgba(108, 58, 255, 0.2)'
    },
    {
      label: 'Jobs',
      value: allJobs && allJobs.length,
      icon: HiBriefcase,
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
      glow: 'rgba(245, 158, 11, 0.2)'
    },
    {
      label: 'Applications',
      value: allApplications && allApplications.length,
      icon: HiDocumentText,
      gradient: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
      glow: 'rgba(16, 185, 129, 0.2)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <>
      <MetaData title="Dashboard" />
      <div className='bg-gray-950 min-h-screen pt-14 md:px-20 px-3 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '350px', height: '350px', top: '10%', right: '10%', opacity: 0.08 }} />

        <div className="pt-1 fixed left-0 z-20 pl-0">
          <motion.div
            onClick={(() => setSideTog(!sideTog))}
            className='cursor-pointer blueCol px-3 py-2 rounded-r-lg'
            whileTap={{ scale: 0.95 }}
          >
            {!sideTog ? "Menu" : <RxCross1 />}
          </motion.div>
        </div>

        <Sidebar sideTog={sideTog} />

        <div className='w-full'>
          {loading ?
            <Loader />
            :
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className='pt-8 flex justify-center items-center'>
                <p className='text-3xl font-bold titleT text-center'>
                  <span className='text-gradient'>Dashboard</span>
                </p>
              </motion.div>

              <div className='grid md:grid-cols-3 grid-cols-1 md:gap-8 gap-6 md:pt-16 pt-10 pb-16 md:px-4'>
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className='glass-card p-8 rounded-2xl flex flex-col items-center gap-4 cursor-default'
                    style={{ boxShadow: `0 0 30px ${stat.glow}` }}
                  >
                    <div className='w-14 h-14 rounded-xl flex items-center justify-center' style={{ background: stat.gradient }}>
                      <stat.icon size={28} className='text-white' />
                    </div>
                    <div className='text-6xl font-bold titleT'>
                      <CountUp start={0} end={stat.value || 0} duration={2} />
                    </div>
                    <p className='text-lg text-gray-300 font-medium'>{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                variants={itemVariants}
                className='w-full flex justify-center items-center pb-28'
              >
                <div className='glass-card p-6 rounded-2xl'>
                  <div className='w-[24rem] md:w-[27rem] h-[27rem]'>
                    <BarChart
                      applications={allApplications && allApplications.length}
                      users={allUsers && allUsers.length}
                      jobs={allJobs && allJobs.length}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          }
        </div>
      </div>
    </>
  )
}
