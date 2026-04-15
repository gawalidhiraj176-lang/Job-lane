import {
    getAllJobsRequest,getAllJobsSuccess,getAllJobsFail,
    getAllUsersRequest,getAllUsersSuccess,getAllUsersFail,
    getAllAppRequest,getAllAppSuccess,getAllAppFail,
    getAppRequest, getAppSuccess, getAppFail,
    updateAppRequest, updateAppSuccess, updateAppFail,
    deleteAppRequest, deleteAppSuccess, deleteAppFail,
    getUserRequest,getUserSuccess,getUserFail,
    updateUserRequest,updateUserSuccess,updateUserFail,
    deleteUserRequest,deleteUserSuccess,deleteUserFail,
    getJobRequest, getJobSuccess, getJobFail,
    updateJobRequest, updateJobSuccess, updateJobFail,
    deleteJobRequest, deleteJobSuccess, deleteJobFail
} from '../slices/AdminSlice'
import {toast} from 'react-toastify'
import api, { getErrorMessage } from '../api'

export const getAllJobsAdmin = () => async (dispatch) => {
    try{
        dispatch(getAllJobsRequest());

        const {data} = await api.get("/admin/allJobs");

        dispatch(getAllJobsSuccess(data.jobs))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getAllJobsFail(message));
    }
}

export const getAllUsersAdmin = () => async (dispatch) => {
    try{
        dispatch(getAllUsersRequest());

        const {data} = await api.get("/admin/allUsers");

        dispatch(getAllUsersSuccess(data.users))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getAllUsersFail(message));
    }
}


export const getAllAppAdmin = () => async (dispatch) => {
    try{
        dispatch(getAllAppRequest());

        const {data} = await api.get("/admin/allApp");

        dispatch(getAllAppSuccess(data.applications))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getAllAppFail(message));
    }
}


export const getAppData = (id) => async (dispatch) => {
    try{
        dispatch(getAppRequest())

        const {data} = await api.get(`/admin/getApplication/${id}`)

        dispatch(getAppSuccess(data.application))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getAppFail(message))
    }
}


export const updateApplication = (id,dataBody) => async (dispatch) => {
    try{
        if(dataBody.status === "not"){
            toast.info("Please Select Status!")
        }else{
         dispatch(updateAppRequest())

         const {data} = await api.put(`/admin/updateApplication/${id}`,dataBody)

         dispatch(updateAppSuccess())
         dispatch(getAppData(id))
         toast.success("Status Updated!")
        }

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(updateAppFail(message))
        toast.error(message)
    }
}


export const deleteApp = (id) => async (dispatch) => {
    try{
        dispatch(deleteAppRequest())

        const {data} = await api.delete(`/admin/deleteApplication/${id}`)

        dispatch(getAllAppAdmin())
        dispatch(deleteAppSuccess())
        toast.success("Application Deleted!")

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(deleteAppFail(message))
        toast.error(message)
    }
}



export const getUserData = (id) => async (dispatch) => {
    try{
        dispatch(getUserRequest())

        const {data} = await api.get(`/admin/getUser/${id}`)

        dispatch(getUserSuccess(data.user))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getUserFail(message));
    }
}


export const updateUser = (id,userData) => async (dispatch) => {
    try{
        dispatch(updateUserRequest());

        const {data} = await api.put(`/admin/updateUser/${id}`,userData)

        dispatch(getUserData(id));
        toast.success("Role Updated Successfully!")
        dispatch(updateUserSuccess())

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(updateUserFail(message))
        toast.error(message)
    }
}


export const deleteUser = (id) => async (dispatch) => {
    try{
        dispatch(deleteUserRequest());

        const {data} = await api.delete(`/admin/deleteUser/${id}`)

        dispatch(getAllUsersAdmin());
        toast.success("User Deleted Successfully!")
        dispatch(deleteUserSuccess())

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(deleteUserFail(message))
        toast.error(message)
    }
}


export const getJobData = (id) => async (dispatch) => {
    try{
        dispatch(getJobRequest());

        const {data} = await api.get(`/admin/getJob/${id}`);

        dispatch(getJobSuccess(data.job))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getJobFail(message));
    }
}

export const updateJobData = (id,jobData) => async (dispatch) => {
    try{
        dispatch(updateJobRequest());

        const {data} = await api.put(`/admin/updateJob/${id}`,jobData);

        dispatch(updateJobSuccess())
        dispatch(getAllJobsAdmin())
        dispatch(getJobData(id))
        toast.success("Job Updated Successfully!")

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(updateJobFail(message));
        toast.error(message)
    }
}


export const deleteJobData = (id) => async (dispatch) => {
    try{
        dispatch(deleteJobRequest());

        const {data} = await api.delete(`/admin/deleteJob/${id}`);

        dispatch(deleteJobSuccess())
        dispatch(getAllJobsAdmin())
        toast.success("Job Deleted Successfully!")

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(deleteJobFail(message));
        toast.error(message)
    }
}
