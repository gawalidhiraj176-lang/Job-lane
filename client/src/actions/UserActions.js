import {
    registerRequest, registerSuccess, registerFail, loginRequest, loginSuccess, loginFail
    , isLoginRequest, isLoginSuccess, isLoginFail, getMeRequest, getMeSuccess, getMeFail,
    changePasswordRequest, changePasswordSuccess, changePasswordFail,
    updateProfileRequest, updateProfileSuccess, updateProfileFail,
    deleteAccountRequest, deleteAccountSuccess, deleteAccountFail, logoutClearState
} from '../slices/UserSlice'
import { toast } from 'react-toastify'
import api, { getErrorMessage } from '../api'



export const registerUser = (userData) => async (dispatch) => {
    try {
        dispatch(registerRequest())

        const { data } = await api.post("/register", userData);

        dispatch(registerSuccess())
        localStorage.setItem('userToken', data.token)
        dispatch(logOrNot())
        toast.success("Registration successful!")

    } catch (err) {
        const message = getErrorMessage(err);
        dispatch(registerFail(message))
        if (message.includes("duplicate") || message.includes("already exists")) {
            toast.error("User already exists.")
        } else {
            toast.error(message)
        }
    }
}


export const loginUser = (userData) => async (dispatch) => {
    try {
        dispatch(loginRequest())

        const { data } = await api.post("/login", userData);

        dispatch(loginSuccess())
        localStorage.setItem('userToken', data.token)
        dispatch(logOrNot())
        dispatch(me())
        toast.success("Login successful!")

    } catch (err) {
        const message = getErrorMessage(err);
        dispatch(loginFail(message))
        toast.error(message)
    }
}


export const logOrNot = () => async (dispatch) => {
    try {
        dispatch(isLoginRequest())

        const { data } = await api.get("/isLogin");

        dispatch(isLoginSuccess(data.isLogin))

    } catch (err) {
        dispatch(isLoginFail())
    }
}


export const me = () => async (dispatch) => {
    try {
        dispatch(getMeRequest())

        const { data } = await api.get("/me");

        localStorage.setItem("role", data.user.role)

        dispatch(getMeSuccess(data.user))

    } catch (err) {
        dispatch(getMeFail())
    }
}


export const changePass = (userData) => async (dispatch) => {
    try {
        dispatch(changePasswordRequest())

        const { data } = await api.put("/changePassword", userData)

        dispatch(changePasswordSuccess())
        toast.success("Password Changed successfully!")

    } catch (err) {
        const message = getErrorMessage(err);
        dispatch(changePasswordFail(message))
        toast.error(message)
    }
}


export const updateProfile = (userData) => async (dispatch) => {
    try {
        dispatch(updateProfileRequest())

        const { data } = await api.put("/updateProfile", userData)

        dispatch(updateProfileSuccess())
        toast.success("Profile Updated successfully!")
        dispatch(me())

    } catch (err) {
        const message = getErrorMessage(err);
        dispatch(updateProfileFail(message))
        toast.error(message)
    }
}


export const deleteAccount = (userData) => async (dispatch) => {
    try {
        dispatch(deleteAccountRequest())

        const { data } = await api.put("/deleteAccount", userData)

        dispatch(deleteAccountSuccess())
        if (data.message === "Account Deleted") {
            toast.success("Account Deleted successfully!")
            localStorage.removeItem('userToken')
            localStorage.removeItem('role')
            dispatch(logOrNot())
            dispatch(logoutClearState())
        } else {
            toast.error("Wrong Password!")
        }

    }
    catch (err) {
        const message = getErrorMessage(err);
        dispatch(deleteAccountFail(message))
        toast.error(message)
    }
}
