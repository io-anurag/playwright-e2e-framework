import { test, expect } from '../../src/fixtures/test-fixtures';

test.describe('Users API', () => {  
  test('should fetch user by ID', async ({ usersClient }) => {
    const response = await usersClient.getUserById(1);
    await usersClient.assertSuccess(response, 200);
    
    const user = await usersClient.json<{ id: number; name: string; email: string }>(response);
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toContain('@');
  });

  test('should list all users', async ({ usersClient }) => {
    const response = await usersClient.listUsers();
    await usersClient.assertSuccess(response, 200);
    
    const users = await usersClient.json<Array<{ id: number; name: string }>>(response);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0].id).toBeDefined();
  });
  
  test('should create a new user', async ({ usersClient }) => {
    const response = await usersClient.createUser({ name: 'QA Architect', job: 'Automation' });
    await usersClient.assertSuccess(response, 201);
    
    const created = await usersClient.json<{ id: number; name: string; job: string }>(response);
    expect(created.name).toBe('QA Architect');
    expect(created.job).toBe('Automation');
    expect(created.id).toBeDefined();
  });
});
