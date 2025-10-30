import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.1.201:5000", // استبدل 192.168.x.x بالـ IP المحلي لجهازك
});

export default API;
