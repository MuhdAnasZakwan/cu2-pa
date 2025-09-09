import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/

const API_URL = "http://localhost:5123/";

export const fetchCourses = async (category, difficulty, price, search, sort) => {
  const response = await axios.get(API_URL + "courses" + 
    (search === "" ? "" : "?search=" + search) +
    (category === "" ? "" : (search !== "" ? "&category=" : "?category=") + category) +
    (difficulty === "" ? "" : (search !== "" || category !== ""  ? "&difficulty=" : "?difficulty=") + difficulty) +
    (price === "" ? "" : (search !== "" || category !== "" || difficulty !== "" ? "&price=" : "?price=") + price) +
    (sort === "" ? "" : (search !== "" || category !== "" || price !== "" || difficulty !== "" ? "&sort=" : "?sort=") + sort)
  );
  return response.data;
}

export const fetchCategories = async () => {
  const response = await axios.get(API_URL + "categories");
  return response.data;
}

export const fetchDifficulties = async () => {
  const response = await axios.get(API_URL + "difficulties");
  return response.data;
}

export const fetchPrices = async () => {
  const response = await axios.get(API_URL + "prices");
  return response.data;
}