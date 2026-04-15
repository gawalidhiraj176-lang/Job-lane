import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Avatar } from '@mantine/core';
import { FaBars } from 'react-icons/fa';
import { RxCross1 } from 'react-icons/rx';
import { MdOutlineBusinessCenter, MdOutlineDashboard } from 'react-icons/md';
import { Menu } from '@mantine/core';
import { FaUserCircle, FaSave } from 'react-icons/fa';
import { MdDoneAll } from 'react-icons/md';
import { RiLogoutBoxFill } from 'react-icons/ri';
import { toast } from 'react-toastify';
import { useSelector, useDispatch } from 'react-redux';
import { logOrNot } from '../actions/UserActions';
import { useNavigate } from 'react-router-dom';
import { logoutClearState } from '../slices/UserSlice';
import { motion, AnimatePresence } from "framer-motion";
import useIsMobile from '../hooks/useIsMobile';

export const Navbar = () => {
    const { isLogin, me } = useSelector(state => state.user);
    const [toggle, setToggle] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const isMobile = useIsMobile();

    const LogOut = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('role');
        dispatch(logOrNot());
        navigate('/');
        toast.success("Logout Successful!");
        dispatch(logoutClearState());
    };

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/jobs', label: 'Jobs' },
        { to: '/contact', label: 'Contact' },
        { to: '/about', label: 'About' }
    ];

    const isActiveLink = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    // Mobile menu animation variants
    const mobileMenuVariants = {
        hidden: {
            opacity: 0,
            x: '100%',
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
        }
    };

    const linkVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.3 }
        })
    };

    return (
        <>
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className='text-white z-20 fixed min-w-full glass-strong'
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
                {!isMobile && <ul className='sm:flex justify-center items-center gap-24 pt-4 pb-3 font-semibold text-lg'>
                    <Link to="/" className='flex fixed left-24 justify-center items-center titleT gap-1'>
                        <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.4 }}
                        >
                            <MdOutlineBusinessCenter size={20} />
                        </motion.div>
                        <span className='text-gradient'>JOBLANE</span>
                    </Link>

                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.to}
                            whileHover={{ y: -2 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <Link
                                to={link.to}
                                className={`cool-link ${isActiveLink(link.to) ? 'active' : ''}`}
                            >
                                {link.label}
                            </Link>
                        </motion.div>
                    ))}

                    {isLogin ? (
                        <Menu shadow="md" width={200}>
                            <Menu.Target>
                                <motion.div
                                    whileHover={{ scale: 1.08 }}
                                    whileTap={{ scale: 0.95 }}
                                    className='cursor-pointer fixed right-32'
                                >
                                    <Avatar radius="xl" src={me.avatar.url} alt="Profile" />
                                </motion.div>
                            </Menu.Target>

                            <Menu.Dropdown className='glass-strong' style={{ background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                <Link to="/profile"><Menu.Item icon={<FaUserCircle size={14} />}>My Profile</Menu.Item></Link>
                                {me.role === "admin" && <Link to="/admin/dashboard"><Menu.Item icon={<MdOutlineDashboard size={14} />}>Dashboard</Menu.Item></Link>}
                                <Link to="/applied"><Menu.Item icon={<MdDoneAll size={14} />}>Applied Jobs</Menu.Item></Link>
                                <Link to="/saved"><Menu.Item icon={<FaSave size={14} />}>Saved Jobs</Menu.Item></Link>
                                <Menu.Divider />
                                <Menu.Item onClick={LogOut} color="red" icon={<RiLogoutBoxFill size={14} />}>Logout</Menu.Item>
                            </Menu.Dropdown>
                        </Menu>
                    ) : (
                        <span className='fixed right-24 flex gap-3'>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link className='cursor-pointer text-sm px-4 py-1.5 rounded-lg blueCol font-medium' to="/login">Login</Link>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link className='cursor-pointer text-sm px-4 py-1.5 rounded-lg border border-purple-500/30 hover:bg-purple-500/10 transition-colors font-medium' to="/register">Register</Link>
                            </motion.div>
                        </span>
                    )}
                </ul>}

                <div className='py-3 px-4 md:hidden justify-between items-center flex'>
                    <Link to="/" className='text-lg titleT flex justify-center items-center gap-1'>
                        <MdOutlineBusinessCenter size={19} />
                        <span className='text-gradient'>JOBLANE</span>
                    </Link>
                    <div className='flex justify-center items-center gap-3'>
                        <div>
                            {isLogin ? (
                                <Menu shadow="md" width={200}>
                                    <Menu.Target>
                                        <Avatar size={30} className='cursor-pointer' radius="xl" src={me.avatar.url} alt="Profile" />
                                    </Menu.Target>

                                    <Menu.Dropdown style={{ background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                        <Link to="/profile"><Menu.Item icon={<FaUserCircle size={14} />}>My Profile</Menu.Item></Link>
                                        {me.role === "admin" && <Link to="/admin/dashboard"><Menu.Item icon={<MdOutlineDashboard size={14} />}>Dashboard</Menu.Item></Link>}
                                        <Link to="/applied"><Menu.Item icon={<MdDoneAll size={14} />}>Applied Jobs</Menu.Item></Link>
                                        <Link to="/saved"><Menu.Item icon={<FaSave size={14} />}>Saved Jobs</Menu.Item></Link>
                                        <Menu.Divider />
                                        <Menu.Item onClick={LogOut} color="red" icon={<RiLogoutBoxFill size={14} />}>Logout</Menu.Item>
                                    </Menu.Dropdown>
                                </Menu>
                            ) : (
                                <span className='flex gap-2'>
                                    <Link className='cursor-pointer text-xs px-3 py-1.5 rounded-lg blueCol' to="/login">Login</Link>
                                    <Link className='cursor-pointer text-xs px-3 py-1.5 rounded-lg border border-purple-500/30' to="/register">Register</Link>
                                </span>
                            )}
                        </div>

                        <motion.div
                            whileTap={{ scale: 0.9 }}
                            className='cursor-pointer'
                            onClick={() => setToggle(!toggle)}
                        >
                            {toggle ? <RxCross1 size={22} /> : <FaBars size={22} />}
                        </motion.div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {toggle && (
                        <motion.div
                            variants={mobileMenuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className='absolute w-screen h-screen z-20 md:hidden'
                        >
                            <ul className='glass-strong flex flex-col gap-16 text-2xl justify-start w-screen h-full pt-20 items-center'>
                                {navLinks.map((link, i) => (
                                    <motion.li
                                        key={link.to}
                                        custom={i}
                                        variants={linkVariants}
                                        initial="hidden"
                                        animate="visible"
                                    >
                                        <Link
                                            onClick={() => setToggle(false)}
                                            to={link.to}
                                            className={`cool-link ${isActiveLink(link.to) ? 'active' : ''}`}
                                        >
                                            {link.label}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
};
