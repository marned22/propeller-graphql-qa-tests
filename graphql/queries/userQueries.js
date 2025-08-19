export const GET_USER_BY_ID =`
  query ($id: ID!) {
    user(id: $id) {
      id
      name
      email
      username
    }
  }
`;

export const GET_USERS = `
  query {
    users {
      data{
        id
        name
      }
    } 
  }
`;