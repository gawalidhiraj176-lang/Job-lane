import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import { MetaData } from '../components/MetaData'
import { Loader } from '../components/Loader'
import { useDispatch, useSelector } from 'react-redux'
import { getSingleJob, saveJob } from '../actions/JobActions'
import { BiBriefcase, BiBuildings, BiRupee } from 'react-icons/bi'
import { AiOutlineSave } from 'react-icons/ai'
import { HiStatusOnline } from 'react-icons/hi'
import { BsPersonWorkspace, BsSend } from 'react-icons/bs'
import { TbLoader2 } from 'react-icons/tb'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'

export const JobDetails = () => {

  const dispatch = useDispatch();
  const { jobDetails, loading, saveJobLoading } = useSelector(state => state.job);
  const { me, isLogin } = useSelector(state => state.user);
  const job = jobDetails;
  const { id } = useParams()

  const navigate = useNavigate()

  useEffect(() => {
    dispatch(getSingleJob(id))
  }, [dispatch, id])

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

  const saveJobHandler = () => {
    dispatch(saveJob(id));
  }

  const notLoginHandler = (str) => {
    if (!isLogin) {
      toast.info(`Please login to ${str} job`)
      navigate("/login")
    }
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

  return (
    <>
      <MetaData title="Job Details" />
      <div className='bg-gray-950 min-h-screen pt-14 md:px-20 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '300px', height: '300px', top: '10%', right: '5%', opacity: 0.1 }} />

        {loading ?
          <Loader />
          :
          <>
            {jobDetails && <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Header */}
              <motion.div variants={itemVariants} className='flex pt-5 md:px-12 pl-4 md:gap-10 gap-5'>
                <div className='flex items-center w-[6rem] flex-shrink-0'>
                  <motion.img
                    src={jobDetails.companyLogo.url}
                    className='rounded-xl'
                    alt={jobDetails.companyName}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  />
                </div>
                <div className='flex flex-col gap-2 md:pt-2'>
                  <p className='text-xl flex gap-2 items-center md:text-3xl font-bold'>
                    <BiBriefcase className='text-purple-400' /> {jobDetails.title}
                  </p>
                  <p className='text-lg flex gap-2 items-center md:text-2xl text-gray-300'>
                    <BiBuildings className='text-gray-400' />{jobDetails.companyName}
                  </p>
                  <p className='text-lg flex gap-2 items-center md:text-xl text-gray-400'>
                    <BsPersonWorkspace size={18} />{jobDetails.employmentType}
                  </p>
                  <p className='text-lg flex gap-2 items-center md:text-xl'>
                    <HiStatusOnline size={18} className='text-gray-400' />
                    <span className={`px-3 py-0.5 rounded-full text-sm font-semibold ${jobDetails.status === "active"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}>
                      {jobDetails.status}
                    </span>
                  </p>
                </div>
              </motion.div>

              {/* Divider */}
              <div className='pt-2 pb-3 md:mx-12 mx-4'>
                <div className='h-px w-full' style={{ background: 'linear-gradient(90deg, transparent, rgba(108,58,255,0.3), transparent)' }} />
              </div>

              {/* Details */}
              <motion.div variants={itemVariants} className='md:px-12 pl-4 pr-4'>
                <p className='text-2xl py-3 titleT flex items-center gap-2'>
                  <span className='w-6 h-1 rounded-full' style={{ background: 'var(--gradient-primary)' }} />
                  Details
                </p>
                <div className='glass-card p-6 rounded-xl'>
                  <ul className='flex flex-col gap-4'>
                    <li className='flex items-center gap-3'>
                      <span className='text-gray-400 min-w-[120px]'>Posted By:</span>
                      <span className='font-medium'>{jobDetails.postedBy.name}</span>
                    </li>
                    <li className='flex items-center gap-3'>
                      <span className='text-gray-400 min-w-[120px]'>Posted At:</span>
                      <span>{convertDateFormat(jobDetails.createdAt.substr(0, 10))}</span>
                    </li>
                    <li className='flex items-center gap-3'>
                      <span className='text-gray-400 min-w-[120px]'>Location:</span>
                      <span>{jobDetails.location}</span>
                    </li>
                    <li className='flex items-center gap-3'>
                      <span className='text-gray-400 min-w-[120px]'>Salary:</span>
                      <span className='flex items-center'><BiRupee /> {(jobDetails.salary / 100000).toFixed(0)} LPA</span>
                    </li>
                    <li className='flex items-center gap-3'>
                      <span className='text-gray-400 min-w-[120px]'>Experience:</span>
                      <span>{jobDetails.experience}</span>
                    </li>
                    <li className='flex items-start gap-3'>
                      <span className='text-gray-400 min-w-[120px] pt-1'>Skills:</span>
                      <div className='flex flex-wrap items-center gap-2'>
                        {jobDetails.skillsRequired.map((e, i) => (
                          <span key={i} className='px-3 py-1 rounded-full text-xs font-semibold' style={{ background: 'var(--gradient-accent)', color: '#000' }}>
                            {e}
                          </span>
                        ))}
                      </div>
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div variants={itemVariants} className='md:px-12 pl-4 pr-4 pt-6'>
                <p className='text-2xl pb-3 titleT flex items-center gap-2'>
                  <span className='w-6 h-1 rounded-full' style={{ background: 'var(--gradient-accent)' }} />
                  Job Description
                </p>
                <div className='glass-card p-6 rounded-xl'>
                  <p className='text-gray-300 leading-relaxed'>{jobDetails.description}</p>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div variants={itemVariants} className='md:px-12 pl-4 flex gap-4 pb-32 pt-8'>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    isLogin ?
                      me.appliedJobs && me.appliedJobs.includes(jobDetails._id) ? toast.error("You are already applied!") :
                        navigate(`/Application/${jobDetails._id}`)
                      :
                      notLoginHandler("apply")
                  }}
                  className={`md:text-base text-sm font-semibold px-8 py-2.5 rounded-xl flex items-center gap-2 transition-all ${me.appliedJobs && me.appliedJobs.includes(jobDetails._id)
                    ? 'bg-green-800/50 border border-green-500/30 cursor-default'
                    : 'bg-green-600 hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20'
                    }`}
                >
                  <BsSend /> {me.appliedJobs && me.appliedJobs.includes(jobDetails._id) ? "Applied" : "Apply"}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (isLogin) {
                      saveJobHandler()
                    } else {
                      notLoginHandler("save")
                    }
                  }}
                  className='md:text-base text-sm font-semibold px-8 py-2.5 rounded-xl flex items-center gap-2 bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all'
                >
                  {saveJobLoading ? <span className='animate-spin px-3'><TbLoader2 size={20} /></span> :
                    <>
                      <AiOutlineSave />
                      {me.savedJobs && me.savedJobs.includes(jobDetails._id) ? "UnSave" : "Save"}
                    </>
                  }
                </motion.button>
              </motion.div>

            </motion.div>}
          </>
        }
      </div>
    </>
  )
}
