import axios from "axios";

export const API_URL = 'https://graphqlzero.almansi.me/api'

export async function graphqlRequest(query, variables) {
  try {
    const response = await axios.post(API_URL, {
      query,
      variables
    });
    return response.data;
  } catch (error) {
    return { errors: [error.message], data: null };
  }
}

