import React, { useEffect, useState } from 'react'
import { MetaData } from '../components/MetaData'
import { FiSearch } from 'react-icons/fi'
import { Loader } from '../components/Loader'
import { JobCard } from '../components/JobCard'
import { useDispatch, useSelector } from 'react-redux'
import { getAllJobs, getSingleJob } from '../actions/JobActions'
import { Slider } from '@mantine/core';
import { RxCross2 } from 'react-icons/rx'
import useIsMobile from '../hooks/useIsMobile'
import { motion, AnimatePresence } from 'framer-motion'


export const Jobs = () => {

  const dispatch = useDispatch()
  const { allJobs, loading } = useSelector(state => state.job)

  const [baseJobs, setBaseJobs] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [category, setCategory] = useState("");
  const [salary, setSalary] = useState(0);
  const [company, setCompany] = useState("");
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const isMobile = useIsMobile()

  const data = ["Technology", "Marketing", "Finance", "Sales", "Legal"]

  const companyData = ["Google", "Apple", "Paypal", "Samsung", "Amazon", "Oracle"]

  useEffect(() => {
    dispatch(getAllJobs());
  }, [])

  useEffect(() => {
    setJobs(allJobs);
    setBaseJobs(allJobs);
  }, [allJobs])

  useEffect(() => {
    const searchArr = baseJobs.filter((e) => (
      e.title.toLowerCase().includes(search.toLowerCase().trim())
    ))

    if (search === "") {
      setJobs(baseJobs)
    } else {
      setJobs(searchArr)
    }
  }, [search, baseJobs])

  const searchHandler = () => {
    const searchArr = baseJobs.filter((e) => (
      e.title.toLowerCase().includes(search.toLowerCase())
    ))

    if (search !== "") {
      setJobs(searchArr)
    }
    else if (searchArr.length === 0) {
      setJobs(baseJobs)
    }
  }

  const leftFilter = (jobsList) => {
    if (category === "" && salary === 0) {
      setJobs(allJobs)
      return
    }
    const leftFilArr = jobsList.filter((item) => (
      item.category.toLowerCase() === category.toLowerCase() && parseInt(item.salary) >= salary
    ))
    setJobs(leftFilArr)
  }

  const removeLeftFilter = () => {
    setCategory("")
    setSalary(0)
    rightFilter(allJobs)
    setCurrentPage(1)
  }

  const rightFilter = (jobsList) => {
    if (company === "") {
      setJobs(allJobs)
      return
    }
    const rightFilArr = jobsList.filter((item) => (
      item.companyName.toLowerCase() === company.toLowerCase()
    ))
    setJobs(rightFilArr)
  }

  const removeRightFilter = () => {
    setCompany("")
    leftFilter(allJobs)
    setCurrentPage(1)
  }

  // Pagination
  const itemsPerPage = 5;
  const totalPageCount = Math.ceil(jobs.length / itemsPerPage);

  const handleNextPage = () => {
    setCurrentPage(prevPage => Math.min(prevPage + 1, totalPageCount));
  };

  const handlePrevPage = () => {
    setCurrentPage(prevPage => Math.max(prevPage - 1, 1));
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedData = jobs.slice(startIndex, endIndex);

  const pageButtons = [];
  const maxButtonsToShow = 3;
  let startButton = Math.max(1, currentPage - Math.floor(maxButtonsToShow / 2));
  let endButton = Math.min(totalPageCount, startButton + maxButtonsToShow - 1);

  for (let i = startButton; i <= endButton; i++) {
    pageButtons.push(
      <button
        key={i}
        onClick={() => handlePageChange(i)}
        className={`mx-1 px-3 py-1.5 rounded-lg transition-all text-sm font-medium ${currentPage === i
          ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
          : 'glass-card text-white hover:border-purple-500/30'
          }`}
      >
        {i}
      </button>
    );
  }

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <>
      <MetaData title="Jobs" />
      <div className='bg-gray-950 min-h-screen pt-14 sm:px-20 px-3 text-white relative overflow-hidden'>

        {/* Background glow */}
        <div className="orb-glow orb-purple" style={{ width: '300px', height: '300px', top: '5%', left: '5%', opacity: 0.08 }} />

        {loading ? <Loader /> :
          <>
            <motion.div
              className='flex-col flex justify-center items-center w-full'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className='text-center pt-8 sm:text-3xl text-2xl font-bold titleT'>
                <p>Find your <span className='text-gradient'>dream job</span> now</p>
              </div>

              {/* Search Bar */}
              <div className='py-3 pt-5 w-full flex justify-center items-center'>
                <motion.div
                  className='flex justify-center w-full items-center'
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className='glass-card flex sm:w-2/5 w-4/5 overflow-hidden' style={{ borderRadius: '12px' }}>
                    <div className='flex justify-center items-center pl-4 text-gray-400'> <FiSearch size={19} /> </div>
                    <input
                      value={search}
                      placeholder='Search Jobs...'
                      onChange={(e) => setSearch(e.target.value)}
                      type="text"
                      className='outline-none bg-transparent text-white px-3 sm:h-12 w-full h-10 py-1 text-sm placeholder:text-gray-500'
                    />
                    <div className='text-gray-400 items-center flex justify-center px-3'>
                      <RxCross2 onClick={() => setSearch("")} size={19} className={`cursor-pointer hover:text-white transition-colors ${search.length !== 0 ? "flex" : "hidden"}`} />
                    </div>
                    <motion.button
                      onClick={() => searchHandler()}
                      className='btn-gradient sm:text-sm text-xs px-6 sm:h-12 h-10 py-1 font-medium'
                      whileTap={{ scale: 0.95 }}
                      style={{ borderRadius: '0 12px 12px 0' }}
                    >
                      Search
                    </motion.button>
                  </div>
                </motion.div>
              </div>

              <div className='flex flex-col pt-1 justify-between sm:flex-row w-full'>

                {/* Left Filter */}
                {!isMobile && <div className='filter1 flex flex-col'>
                  <motion.div
                    className='flex justify-start flex-col filter glass-card p-4 rounded-xl'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className='text-lg font-semibold titleT flex items-center gap-2'>
                      <span className='w-4 h-1 rounded-full' style={{ background: 'var(--gradient-primary)' }} />
                      Categories
                    </p>
                    <ul className='flex pt-3 flex-col gap-2'>
                      {data.map((e, i) => (
                        <li key={i} onClick={() => setCategory(e)} className={`hover:text-purple-400 cursor-pointer text-sm transition-colors px-2 py-1 rounded-lg ${category === e ? "text-purple-400 bg-purple-500/10" : "text-gray-300"}`}>
                          {e}
                        </li>
                      ))}
                    </ul>

                    <div className='pt-5'>
                      <p className='text-lg font-semibold titleT pb-3 flex items-center gap-2'>
                        <span className='w-4 h-1 rounded-full' style={{ background: 'var(--gradient-accent)' }} />
                        Salary
                      </p>
                      <Slider
                        color="grape"
                        className='outline-none w-44'
                        onChange={setSalary}
                        value={salary}
                        min={0}
                        max={2000000}
                      />
                    </div>

                    <div className='flex flex-col gap-2 w-full pt-5'>
                      <motion.button
                        onClick={() => leftFilter(jobs)}
                        className='btn-gradient px-3 py-1.5 text-xs rounded-lg font-medium'
                        whileTap={{ scale: 0.95 }}
                      >
                        Apply Filter
                      </motion.button>
                      <motion.button
                        onClick={() => removeLeftFilter()}
                        className='glass-card px-3 py-1.5 text-xs rounded-lg font-medium hover:border-red-500/30'
                        whileTap={{ scale: 0.95 }}
                      >
                        Remove Filter
                      </motion.button>
                    </div>
                  </motion.div>
                </div>}

                {/* Job List */}
                <div className='sm:w-2/4 pb-20 pt-2'>
                  <motion.div
                    className='flex flex-col sm:overflow-y-auto sm:max-h-[30em] gap-4'
                    variants={listVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {jobs && displayedData
                      .filter(job => job._id)
                      .sort((a, b) => {
                        const dateA = new Date(a.createdAt);
                        const dateB = new Date(b.createdAt);
                        return dateB - dateA;
                      }).map((job, i) => (
                        <motion.div key={job._id} variants={listItemVariants}>
                          <JobCard onClick={() => {
                            dispatch(getSingleJob(job._id))
                          }}
                            job={job} />
                        </motion.div>
                      ))
                    }

                    <div className={`${jobs.length === 0 ? "flex" : "hidden"} w-full justify-center items-center text-center pt-16 pb-12 sm:text-xl text-lg text-gray-400`}>
                      No Jobs available according to your preferences
                    </div>
                  </motion.div>

                  {/* Pagination */}
                  <div className='justify-center pt-12 items-center'>
                    <div className='flex flex-col'>
                      <div className="flex justify-center mt-1">
                        <motion.button
                          onClick={handlePrevPage}
                          disabled={currentPage === 1}
                          className="glass-card hover:border-purple-500/30 font-medium py-2 px-4 mr-2 rounded-lg text-sm disabled:opacity-30"
                          whileTap={{ scale: 0.95 }}
                        >
                          Previous
                        </motion.button>

                        {pageButtons}

                        <motion.button
                          onClick={handleNextPage}
                          disabled={currentPage === totalPageCount}
                          className="glass-card hover:border-purple-500/30 font-medium py-2 px-4 ml-2 rounded-lg text-sm disabled:opacity-30"
                          whileTap={{ scale: 0.95 }}
                        >
                          Next
                        </motion.button>
                      </div>

                      {/* Mobile Filters */}
                      <div className='flex justify-between pt-10 px-6'>
                        <div className='filter1 sm:hidden flex flex-col'>
                          <div className='flex justify-start flex-col filter glass-card p-4 rounded-xl'>
                            <p className='text-base font-semibold titleT'>Categories</p>
                            <ul className='flex pt-3 text-sm flex-col gap-2'>
                              {data.map((e, i) => (
                                <li key={i} onClick={() => setCategory(e)} className={`hover:text-purple-400 cursor-pointer transition-colors ${category === e ? "text-purple-400" : "text-gray-300"}`}>{e}</li>
                              ))}
                            </ul>
                            <div className='pt-5'>
                              <p className='text-base font-semibold titleT pb-3'>Salary</p>
                              <Slider
                                color="grape"
                                className='outline-none w-32'
                                onChange={setSalary}
                                value={salary}
                                min={0}
                                max={2000000}
                              />
                            </div>
                            <div className='flex text-sm flex-col gap-2 pt-5'>
                              <button onClick={() => leftFilter(jobs)} className='btn-gradient px-2 py-1.5 text-xs rounded-lg'>Apply Filter</button>
                              <button onClick={() => removeLeftFilter()} className='glass-card px-2 py-1.5 text-xs rounded-lg'>Remove Filter</button>
                            </div>
                          </div>
                        </div>

                        <div className='filter2 sm:hidden flex flex-col ml-8'>
                          <div className='flex justify-end flex-col filter glass-card p-4 rounded-xl'>
                            <p className='text-base font-semibold titleT'>Companies</p>
                            <div className='pt-3 flex flex-col justify-end text-right gap-2'>
                              {companyData.map((e, i) => (
                                <div key={i} onClick={() => setCompany(e)} className={`${company === e ? "text-purple-400" : "text-gray-300"} cursor-pointer text-sm hover:text-purple-400 transition-colors`}>{e}</div>
                              ))}
                            </div>
                            <div className='flex text-sm flex-col gap-2 pt-5'>
                              <button onClick={() => rightFilter(jobs)} className='btn-gradient px-2 py-1.5 text-xs rounded-lg'>Apply Search</button>
                              <button onClick={() => removeRightFilter()} className='glass-card px-2 py-1.5 text-xs rounded-lg'>Remove Search</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Filter */}
                {!isMobile && <div className='filter2 flex flex-col ml-16'>
                  <motion.div
                    className='flex justify-end flex-col filter glass-card p-4 rounded-xl'
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className='text-lg font-semibold titleT flex items-center gap-2'>
                      <span className='w-4 h-1 rounded-full' style={{ background: 'var(--gradient-accent)' }} />
                      Companies
                    </p>
                    <div className='pt-3 flex flex-col justify-end text-right gap-2'>
                      {companyData.map((e, i) => (
                        <div key={i} onClick={() => setCompany(e)} className={`${company === e ? "text-purple-400 bg-purple-500/10" : "text-gray-300"} cursor-pointer hover:text-purple-400 transition-colors text-sm px-2 py-1 rounded-lg`}>{e}</div>
                      ))}
                    </div>
                    <div className='flex flex-col gap-2 pt-5'>
                      <motion.button
                        onClick={() => rightFilter(jobs)}
                        className='btn-gradient px-3 py-1.5 text-xs rounded-lg font-medium'
                        whileTap={{ scale: 0.95 }}
                      >
                        Apply Search
                      </motion.button>
                      <motion.button
                        onClick={() => removeRightFilter()}
                        className='glass-card px-3 py-1.5 text-xs rounded-lg font-medium hover:border-red-500/30'
                        whileTap={{ scale: 0.95 }}
                      >
                        Remove Search
                      </motion.button>
                    </div>
                  </motion.div>
                </div>}

              </div>
            </motion.div>
          </>
        }
      </div>
    </>
  )
}
