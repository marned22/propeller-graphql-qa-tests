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
