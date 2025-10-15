import axios, { AxiosInstance } from "axios";

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const createApiClient = (url : string) : AxiosInstance => {
  const baseUrl = API_BASE_URL;
  const client = axios.create({
    baseURL : baseUrl,
    timeout : 15000,
    headers: { 'Content-Type': 'application/json' },
  });
  return client;
}

export const defaultClient = createApiClient(API_BASE_URL);