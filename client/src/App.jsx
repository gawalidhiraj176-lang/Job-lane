import { useEffect } from 'react'
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Jobs } from './pages/Jobs'
import { Contact } from './pages/Contact'
import { About } from './pages/About'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { MyProfile } from './pages/MyProfile'
import { AppliedJobs } from './pages/AppliedJobs'
import { SavedJobs } from './pages/SavedJobs'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { JobDetails } from './pages/JobDetails'
import { ChangePassword } from './pages/ChangePassword'
import { useSelector, useDispatch } from 'react-redux'
import { logOrNot, me } from './actions/UserActions'
import { EditProfile } from './pages/EditProfile'
import { DeleteAccount } from './pages/DeleteAccount'
import { Dashboard } from './pages/Dashboard'
import { CreateJob } from './pages/CreateJob'
import { getAllJobs } from './actions/JobActions'
import { JobsLayout } from './pages/JobsLayout'
import { Application } from './pages/Application'
import { ApplicationDetails } from './pages/ApplicationDetails'
import { ViewAllJobAdmin } from './pages/VIewAllJobAdmin'
import { ViewAllAppli } from './pages/ViewAllAppli'
import { ViewAllUsersAdmin } from './pages/ViewAllUsersAdmin'
import { EditAppAdmin } from './pages/EditAppAdmin'
import { EditUserAdmin } from './pages/EditUserAdmin'
import { EditJobAdmin } from './pages/EditJobAdmin'
import NotFound from './pages/NotFound'
import UnAuthorized from './pages/UnAuthorized'
import ScrollToTopWhenRouteChanges from './components/ScrollToTopOnRouteChange.jsx'
import { AnimatePresence, motion } from 'framer-motion'



function App() {

  const dispatch = useDispatch()
  const location = useLocation()

  const { isLogin } = useSelector(state => state.user)


  useEffect(() => {
    dispatch(me());
  }, [dispatch, isLogin]);


  useEffect(() => {
    dispatch(logOrNot());
    dispatch(getAllJobs())
  }, []);

  const ProtectedRoute = ({ isAllowed, redirectPath = '/unauthorized', children }) => {
    if (!isAllowed) {
      return <Navigate to={redirectPath} replace />;
    }

    return children ? children : <Outlet />
  }

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.2 } }
  }


  return (
    <>
      <ScrollToTopWhenRouteChanges />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Routes location={location}>

            <Route exact path='/' element={<Home />} />
            <Route path='/jobs' element={<Jobs />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/details/:id' element={<JobDetails />} />

            <Route element={<ProtectedRoute isAllowed={['applicant', 'admin'].includes(localStorage.getItem('role'))} />}>
              <Route path='/profile' element={<MyProfile />} />
              <Route path='/applied' element={<AppliedJobs />} />
              <Route path='/saved' element={<SavedJobs />} />
              <Route path='/changePassword' element={<ChangePassword />} />
              <Route path='/editProfile' element={<EditProfile />} />
              <Route path='/deleteAccount' element={<DeleteAccount />} />
              <Route path='/JobsLayout' element={<JobsLayout />} />
              <Route path='/Application/:id' element={<Application />} />
              <Route path='/Application/Details/:id' element={<ApplicationDetails />} />

            </Route>

            <Route element={<ProtectedRoute isAllowed={"admin" === localStorage.getItem('role')} />}>
              <Route path='/admin/dashboard' element={<Dashboard />} />
              <Route path='/admin/postJob' element={<CreateJob />} />
              <Route path='/admin/allJobs' element={<ViewAllJobAdmin />} />
              <Route path='/admin/allApplications' element={<ViewAllAppli />} />
              <Route path='/admin/allUsers' element={<ViewAllUsersAdmin />} />
              <Route path='/admin/update/application/:id' element={<EditAppAdmin />} />
              <Route path='/admin/user/role/:id' element={<EditUserAdmin />} />
              <Route path='/admin/job/details/:id' element={<EditJobAdmin />} />
            </Route>


            <Route path='*' element={<NotFound />} />
            <Route path='/unauthorized' element={<UnAuthorized />} />


          </Routes>
        </motion.div>
      </AnimatePresence>


      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        className="mt-14 font-bold"
        toastStyle={{
          background: 'rgba(17, 24, 39, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '12px'
        }}
      />

      <Footer />

    </>
  )
}

export default App
