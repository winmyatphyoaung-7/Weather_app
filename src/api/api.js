import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5'
 
});

export const api_key =  '5a814d2046c5bfc9db859e41f915a4b4'

