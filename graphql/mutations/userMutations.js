export const CREATE_USER = `
  mutation($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      email
      username
    }
  }
`;

export const UPDATE_USER = `
  mutation($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      id
      name
      email
      username
    }
  }
`;

export const DELETE_USER = `
  mutation($id: ID!) {
    deleteUser(id: $id)
  }
`;