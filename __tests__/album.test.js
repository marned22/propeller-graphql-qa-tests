import { graphqlRequest } from "../utils/graphqlclient.js";
import { GET_ALBUMS_BY_USER, GET_ALBUM_BY_ID } from "../graphql/queries/albumQueries.js";
import { CREATE_ALBUM } from "../graphql/mutations/albumMutations.js";

describe('Album API', () => {
    let createdAlbumId;
    
    test('Get album by ID' , async () => {
        const variables = { id: '1' };
        const response = await graphqlRequest(GET_ALBUM_BY_ID, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.album).toBeDefined();
        expect(response.data.album.id).toBe('1');
        expect(response.data.album.title).toBeDefined();
        expect(response.data.album.user).toBeDefined();
        expect(response.data.album.user.id).toBeDefined();
        expect(response.data.album.user.name).toBeDefined();
    });

    test('Get album by user', async () => {
        const variables = { id: '1' };
        const response = await graphqlRequest(GET_ALBUMS_BY_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.user.albums).toBeDefined();
        expect(response.data.user.albums.data.length).toBeGreaterThan(0);
        expect(response.data.user.albums.data[0].id).toBeDefined();
        
    });

    test('Create a Album', async () => {
        const variables ={
            input: {
                title: 'Test Album Title',
                userId: '1'
            }
        };

        const response = await graphqlRequest(CREATE_ALBUM, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.createAlbum).toBeDefined();
        expect(response.data.createAlbum.title).toBe('Test Album Title');
        expect(response.data.createAlbum.user).toBeDefined();
        expect(response.data.createAlbum.user.id).toBe('1');
        expect(response.data.createAlbum.id).toBeDefined();

        createdAlbumId = response.data.createAlbum.id;
    });

    test('Handle non-existent album', async () => {
        const variables = { id: '999' };
        const response = await graphqlRequest(GET_ALBUM_BY_ID, variables);

        expect(response.errors).toBeUndefined();

        const album = response.data.album;

        expect(album).toBeDefined();
        expect(album.id).toBeNull();
        expect(album.title).toBeNull();
        expect(album.user.id).toBeNull();
        expect(album.user.name).toBeNull();
    });
});