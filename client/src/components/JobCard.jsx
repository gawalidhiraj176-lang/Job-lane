import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import useIsMobile from '../hooks/useIsMobile';


export const JobCard = ({ job }) => {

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

    const isMobile = useIsMobile()

    const descLength = isMobile ? 39 : 64;

    return (
        <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <Link to={`/details/${job._id}`} className='text-white flex flex-col gap-2 glass-card md:px-5 px-4 w-full py-4'>

                <div className='flex gap-5 relative'>
                    <div className='flex justify-center items-center flex-shrink-0'>
                        <img src={job.companyLogo.url} className='w-[4rem] rounded-lg' alt={job.companyName} />
                    </div>
                    <div className='flex flex-col gap-0.5'>
                        <p className='md:text-xl text-lg font-semibold'>{job.title}</p>
                        <p className='text-sm text-gray-300'>{job.companyName}</p>
                        <p className='text-sm text-gray-400'>{job.description.slice(0, descLength)}...</p>
                        <div className='absolute md:right-3 right-0 md:top-1/2 top-3 md:-translate-y-1/2'>
                            <motion.span
                                className='btn-gradient font-semibold md:text-sm text-xs px-4 py-1.5 rounded-lg inline-block'
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Apply
                            </motion.span>
                        </div>
                    </div>
                </div>

                <div className='flex md:gap-8 gap-3 md:text-sm text-xs text-gray-400 pt-1'>
                    <span>{convertDateFormat(job.createdAt.substr(0, 10))}</span>
                    <span className='text-purple-400 font-medium'>{job.employmentType}</span>
                    <span>{job.location}</span>
                </div>

            </Link>
        </motion.div>
    )
}
