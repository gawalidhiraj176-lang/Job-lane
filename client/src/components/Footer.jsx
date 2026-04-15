import React from 'react'
import { MdOutlineBusinessCenter } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitterSquare, FaYoutube } from 'react-icons/fa'
import { AiFillInstagram, AiFillMail } from 'react-icons/ai'
import { motion } from 'framer-motion'


export const Footer = () => {
  const socialIcons = [
    { Icon: FaFacebook, color: '#2D68C4', label: 'Facebook' },
    { Icon: FaTwitterSquare, color: '#1DA1F2', label: 'Twitter' },
    { Icon: FaYoutube, color: '#FF0000', label: 'YouTube' },
    { Icon: AiFillInstagram, color: '#C13584', label: 'Instagram' },
    { Icon: AiFillMail, color: '#D44638', label: 'Email' }
  ];

  return (
    <>
      <div className="relative overflow-hidden">
        {/* Gradient top border */}
        <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(108,58,255,0.5), rgba(168,85,247,0.3), transparent)' }} />

        <div className="bg-gray-900/80 backdrop-blur-md text-white py-8 grid md:grid-cols-3 grid-cols-1 md:gap-6 gap-6 md:justify-center px-6">
          <div className="flex gap-8 justify-center items-center">
            {['Home', 'Jobs', 'About', 'Contact'].map((item) => (
              <motion.div key={item} whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm font-medium"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </div>

          <div>
            <div className="flex flex-col justify-center items-center">
              <p className="titleT text-2xl flex justify-center items-center gap-1">
                <MdOutlineBusinessCenter />
                <span className="text-gradient">JOBLANE</span>
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Giving best opportunities to best people.
              </p>
            </div>

            <div className="flex gap-4 py-4 justify-center items-center">
              {socialIcons.map(({ Icon, color, label }, i) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -3, scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <Icon
                    className={`cursor-pointer text-gray-400 hover:text-[${color}] duration-200 ease transition-colors`}
                    style={{ '--hover-color': color }}
                    size={22}
                    aria-label={label}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center items-center gap-1">
            <p className="text-sm text-gray-400">
              Designed and Developed by{" "}
              <Link
                target="_blank"
                className="text-purple-400 hover:text-purple-300 transition-colors underline"
                to="https://github.com"
              >
                Dhiraj Gawali
              </Link>
            </p>
            <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} JobLane. All rights reserved.</p>
          </div>
        </div>
      </div>
    </>
  );
};
