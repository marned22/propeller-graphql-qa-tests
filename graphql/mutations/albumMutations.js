export const CREATE_ALBUM = `
  mutation ($input: CreateAlbumInput!) {
    createAlbum(input: $input) {
      id
      title
      user {
        id
        name
      }
    }
  }
`;

export const UPDATE_ALBUM = `
  mutation ($id: ID!, $input: UpdateAlbumInput!) {
    updateAlbum(id: $id, input: $input) {
      id
      title
      user {
        id
        name
      }
    }
  }
`;

export const DELETE_ALBUM = `
  mutation ($id: ID!) {
    deleteAlbum(id: $id)
  }
`;
