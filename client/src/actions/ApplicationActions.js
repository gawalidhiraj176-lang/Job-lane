import {createApplicationRequest, createApplicationSuccess, createApplicationFail,
    allAppliedJobsRequest, allAppliedJobsSuccess, allAppliedJobsFail,
    applicationDetailsRequest, applicationDetailsSuccess, applicationDetailsFail,
    deleteApplicationRequest, deleteApplicationSuccess, deleteApplicationFail} from '../slices/ApplicationSlice'

import {me} from '../actions/UserActions'
import {toast} from 'react-toastify'
import api, { getErrorMessage } from '../api'

export const createApplication = (id) => async (dispatch) => {
    try{
        dispatch(createApplicationRequest())

        const { data } = await api.post(`/createApplication/${id}`, {});

        dispatch(createApplicationSuccess())
        toast.success("Applied Successfully")
        dispatch(me())

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(createApplicationFail(message))
        toast.error(message)
        dispatch(me())
    }
}


export const getAppliedJob = () => async (dispatch) => {
    try{
        dispatch(allAppliedJobsRequest())

        const {data} = await api.get("/getAllApplication");

        dispatch(allAppliedJobsSuccess(data.allApplications))

    }catch(err){
        dispatch(allAppliedJobsFail())
    }
}


export const getSingleApplication = (id) => async (dispatch) => {
    try{
        dispatch(applicationDetailsRequest())

        const {data} = await api.get(`/singleApplication/${id}`);

        dispatch(applicationDetailsSuccess(data.application))

    }catch(err){
        dispatch(applicationDetailsFail())
    }
}

export const deleteApplication = (id) => async (dispatch) => {
    try{
        dispatch(deleteApplicationRequest())

        const {data} = await api.delete(`/deleteApplication/${id}`)

        dispatch(deleteApplicationSuccess())
        dispatch(getAppliedJob())
        dispatch(me())

        toast.success("Application Deleted Successfully!")

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(deleteApplicationFail(message))
        toast.error(message)
    }
}