import { post, get, put } from './request'

export const login = (data) => post('/user/login', data)

export const register = (data) => post('/user/register', data)

export const getUserInfo = () => get('/user/info')

export const updateProfile = (data) => put('/user/profile', data)
