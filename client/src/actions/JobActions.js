import {newPostRequest, newPostSuccess, newPostFail, allJobsRequest, allJobsSuccess, allJobsFail,
    jobDetailsRequest, jobDetailsSuccess, jobDetailsFail, jobSaveRequest, jobSaveSuccess, jobSaveFail,
    getSavedJobsRequest, getSavedJobsSuccess, getSavedJobsFail
} from '../slices/JobSlice'
import {toast} from 'react-toastify'
import {me} from '../actions/UserActions'
import api, { getErrorMessage } from '../api'


export const createJobPost = (jobData) => async (dispatch) => {
    try{
        dispatch(newPostRequest());

        const {data} = await api.post("/create/job", jobData);

        dispatch(newPostSuccess());
        toast.success("Job posted successfully!")

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(newPostFail(message))
        toast.error(message)
    }
}

export const getAllJobs = () => async (dispatch) => {
    try{
        dispatch(allJobsRequest());

        const {data} = await api.get("/jobs");

        dispatch(allJobsSuccess(data.Jobs));

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(allJobsFail(message))
    }
}


export const getSingleJob = (id) => async (dispatch) => {
    try{
        dispatch(jobDetailsRequest());

        const {data} = await api.get(`/job/${id}`);

        dispatch(jobDetailsSuccess(data.job));

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(jobDetailsFail(message))
    }
}

export const saveJob = (id) => async (dispatch) => {
    try{
        dispatch(jobSaveRequest());

        const {data} = await api.get(`/saveJob/${id}`);

        dispatch(me())
        dispatch(jobSaveSuccess());
        toast.success(data.message)

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(jobSaveFail(message));
        toast.error(message)
    }
}


export const getSavedJobs = () => async (dispatch) => {
    try{
        dispatch(getSavedJobsRequest())

        const {data} = await api.get("/getSavedJobs");

        dispatch(getSavedJobsSuccess(data))

    }catch(err){
        const message = getErrorMessage(err);
        dispatch(getSavedJobsFail(message))
    }
}