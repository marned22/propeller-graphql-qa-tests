import { graphqlRequest } from '../utils/graphqlclient.js'
import { GET_USER_BY_ID, GET_USERS } from '../graphql/queries/userQueries.js'
import { CREATE_USER, UPDATE_USER, DELETE_USER } from '../graphql/mutations/userMutations.js'

describe('User API', () => {
    let createdUserId;

    test('Get User By ID', async () => {
        const variables = { id: '1'};
        const response = await graphqlRequest(GET_USER_BY_ID, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.user).toBeDefined();
        expect(response.data.user.id).toBe('1');
        expect(response.data.user.name).toBeDefined();
        expect(response.data.user.email).toBeDefined();
        expect(response.data.user.username).toBeDefined();
    });

    test('Get All Users', async () => {
        const response = await graphqlRequest(GET_USERS);

        expect(response.errors).toBeUndefined();
        expect(response.data.users).toBeDefined();
        expect(response.data.users.data).toBeInstanceOf(Array);
        expect(response.data.users.data.length).toBeGreaterThan(0);
        expect(response.data.users.data[0]).toHaveProperty('id');
        expect(response.data.users.data[0]).toHaveProperty('name');
    });
    
    test('Create a User', async () => {
        const variables = {
            input: {
                name: 'Test User',
                email: 'testuser@example.com',
                username: 'testuser'
            }
        };

        const response = await graphqlRequest(CREATE_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.createUser).toBeDefined();
        expect(response.data.createUser.name).toBe('Test User');
        expect(response.data.createUser.email).toBe('testuser@example.com');
        expect(response.data.createUser.username).toBe('testuser');
        expect(response.data.createUser.id).toBeDefined();

        createdUserId = response.data.createUser.id;
    });

    test('Update a User', async () => {
        const variables = {
            id: '1',
            input: {
                name: 'Updated User Name',
                email: 'updated@example.com',
                username: 'updateduser'
            }
        };

        const response = await graphqlRequest(UPDATE_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.updateUser).toBeDefined();
        expect(response.data.updateUser.id).toBe('1');
        expect(response.data.updateUser.name).toBe('Updated User Name');
        expect(response.data.updateUser.email).toBe('updated@example.com');
        expect(response.data.updateUser.username).toBe('updateduser');
    });

    test('Update a User - partial update', async () => {
        const variables = {
            id: '1',
            input: {
                name: 'Partially Updated Name'
            }
        };

        const response = await graphqlRequest(UPDATE_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.updateUser).toBeDefined();
        expect(response.data.updateUser.id).toBe('1');
        expect(response.data.updateUser.name).toBe('Partially Updated Name');
    });

    test('Delete a User', async () => {
        const variables = { id: '1' };

        const response = await graphqlRequest(DELETE_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.deleteUser).toBeDefined();
        expect(response.data.deleteUser).toBe(true);
    });

    test('Delete a non-existent User', async () => {
        const variables = { id: '99999' };

        const response = await graphqlRequest(DELETE_USER, variables);

        expect(response.errors).toBeUndefined();
        expect(response.data.deleteUser).toBeDefined();
    });

    test('Handle non-existent users', async () => {
        const variables = { id: '999' };
        const response = await graphqlRequest(GET_USER_BY_ID, variables);

        expect(response.errors).toBeUndefined();

        const user = response.data.user;

        expect(user).toBeDefined();
        expect(user.id).toBeNull();
        expect(user.name).toBeNull();
        expect(user.email).toBeNull();
        expect(user.username).toBeNull();
    });
})