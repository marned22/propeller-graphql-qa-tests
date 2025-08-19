export const GET_ALBUM_BY_ID = `
  query ($id: ID!) {
    album(id: $id) {
      id
      title
      user{
        id
        name
      }
    }
  }
`;

export const GET_ALBUMS_BY_USER = `
  query ($id: ID!) {
    user(id: $id) {
      albums {
        data {
          id
          title
        }
      }
    }
  }
`;