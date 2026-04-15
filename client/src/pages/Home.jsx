import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MetaData } from '../components/MetaData'
import { useSelector, useDispatch } from 'react-redux';
import { getAllJobs } from '../actions/JobActions';
import Testimonials from '../components/Testimonials/Testimonials.jsx';
import { motion } from 'framer-motion';


export const Home = () => {

    const dispatch = useDispatch()
    const { loading, allJobs } = useSelector(state => state.job)


    const data = [
        { link: "/images/JobData/1.jpg" },
        { link: "/images/JobData/2.jpg" },
        { link: "/images/JobData/3.jpg" },
        { link: "/images/JobData/4.jpg" },
        { link: "/images/JobData/5.jpg" },
        { link: "/images/JobData/6.jpg" },
        { link: "/images/JobData/7.jpg" },
        { link: "/images/JobData/8.jpg" },
        { link: "/images/JobData/9.jpg" },
        { link: "/images/JobData/10.jpg" },
        { link: "/images/JobData/11.jpg" },
        { link: "/images/JobData/12.jpg" },
        { link: "/images/JobData/13.jpg" },
        { link: "/images/JobData/14.jpg" },
        { link: "/images/JobData/15.jpg" },
        { link: "/images/JobData/16.jpg" },
        { link: "/images/JobData/17.jpg" },
        { link: "/images/JobData/18.jpg" },
        { link: "/images/JobData/19.jpg" },
        { link: "/images/JobData/20.jpg" }
    ]


    useEffect(() => {
        dispatch(getAllJobs())
    }, [])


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

    // Safe featured jobs - take first 3 available
    const featuredJobs = allJobs && allJobs.length > 0
        ? allJobs.slice(0, Math.min(3, allJobs.length))
        : [];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
        }
    };

    const cardHoverVariants = {
        rest: { scale: 1, borderColor: 'rgba(55, 65, 81, 1)' },
        hover: {
            scale: 1.02,
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
        }
    };

    return (
        <>
            <MetaData title="JobLane" />
            <div className='min-h-screen md:px-20 px-3 pt-14 flex text-white bg-gray-950 relative overflow-hidden'>

                {/* Background glow orbs */}
                <div className="orb-glow orb-purple" style={{ width: '400px', height: '400px', top: '-100px', right: '-100px', opacity: 0.15 }} />
                <div className="orb-glow orb-pink" style={{ width: '300px', height: '300px', bottom: '20%', left: '-80px', opacity: 0.1 }} />

                <motion.div
                    className='w-full flex pt-28 flex-col justify-start items-center gap-4'
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >

                    {/* Hero Section */}
                    <motion.div variants={itemVariants} className='flex md:flex-row flex-col items-center justify-center md:gap-10 gap-3'>
                        <motion.div
                            className='md:text-8xl text-6xl titleT'
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                        >
                            <span className='text-gradient'>JOBLANE</span>
                        </motion.div>
                        <motion.div
                            className='flex justify-center items-center pt-1'
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link to="/jobs" className='font-semibold md:text-2xl text-lg btn-gradient md:py-3 py-2 px-6 md:px-10 rounded-xl'>
                                Browse Jobs
                            </Link>
                        </motion.div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <p className='md:text-xl text-sm text-gray-300'>Your <span className='text-gradient-accent font-semibold'>gateway</span> to job opportunities.</p>
                    </motion.div>


                    {/* Featured Jobs */}
                    <motion.div
                        variants={itemVariants}
                        className='pt-[8rem] md:px-[1rem] px-[0rem] w-full'
                    >
                        <div className='titleT pb-6 text-2xl'>
                            <p className='titleT flex items-center gap-2'>
                                <span className='w-8 h-1 rounded-full' style={{ background: 'var(--gradient-primary)' }} />
                                Featured Jobs
                            </p>
                        </div>
                        <div>
                            {
                                loading ?
                                    <div className='w-full flex justify-center items-center'>
                                        <span className="loader1"></span>
                                    </div> :
                                    <motion.div
                                        className='flex md:flex-row flex-col gap-4'
                                        variants={containerVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, margin: '-50px' }}
                                    >
                                        {featuredJobs.map((job, index) => (
                                            <motion.div
                                                key={job._id}
                                                variants={itemVariants}
                                                whileHover="hover"
                                                initial="rest"
                                            >
                                                <Link
                                                    to={`/details/${job._id}`}
                                                    className='flex gap-2 glass-card md:w-[26rem] w-full p-4 flex-col'
                                                >
                                                    <div className='flex gap-3'>
                                                        <div className='w-[5rem] flex justify-center items-center'>
                                                            <img src={job.companyLogo.url} alt={job.title} className='w-[4rem] rounded-lg' />
                                                        </div>
                                                        <div>
                                                            <p className='text-xl font-semibold'>{job.title}</p>
                                                            <p className='text-lg text-gray-300'>{job.companyName}</p>
                                                            <p className='text-sm text-gray-400'>{job.description.slice(0, 30) + "..."}</p>
                                                        </div>
                                                    </div>
                                                    <div className='flex text-sm gap-8 text-gray-400 pt-1'>
                                                        <span>{convertDateFormat(job.createdAt.slice(0, 10))}</span>
                                                        <span className='text-purple-400'>{job.employmentType}</span>
                                                        <span>{job.location}</span>
                                                    </div>
                                                </Link>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                            }
                        </div>
                    </motion.div>


                    {/* Company Logos */}
                    <motion.div
                        variants={itemVariants}
                        className='pt-20 flex flex-col gap-4 md:px-[1rem] px-[1rem]'
                    >
                        <div className='text-2xl titleT flex items-center gap-2'>
                            <span className='w-8 h-1 rounded-full' style={{ background: 'var(--gradient-accent)' }} />
                            Companies on our site
                        </div>
                        <motion.div
                            className="flex flex-wrap gap-4"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            {data.map((e, i) => (
                                <motion.div
                                    key={i}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.1, filter: 'brightness(1.2)' }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className='p-2 rounded-lg hover:bg-white/5 transition-colors'
                                >
                                    <img src={e.link} className='w-[4rem]' alt="Company logo" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>


                    <Testimonials />

                    <motion.div
                        variants={itemVariants}
                        className="pt-[7rem] pb-[10rem] md:px-[14rem] px-[1rem] text-center"
                    >
                        <p className='text-gray-300 text-lg leading-relaxed'>
                            Discover the Power of Possibility with <span className='text-gradient font-semibold'>JobLane</span>: Where Your Professional Journey Takes Flight, Guided by a Network of Diverse Opportunities!
                        </p>
                    </motion.div>

                </motion.div>
            </div>
        </>
    )
}
