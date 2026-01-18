import axios from 'axios';

const API = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const getPosts = () => API.get('/posts');
