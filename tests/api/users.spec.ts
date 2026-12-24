import { test, expect } from '@playwright/test';

test('Get /users renvoie 10 utilisateurs', {tag: '@api'}, async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(response.status()).toBe(200);

    const users = await response.json(); 
    expect(users).toHaveLength(10);
    expect(users[0].name).toBe('Leanne Graham');
});

test('Get /user/1 renvoie le 1er utilisateur', {tag: '@api'}, async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(response.status()).toBe(200);

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.username).toBe('Bret');
});
test('POST /posts crée un post', {tag: '@api'}, async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {title: 'Bonjour', body: 'Mon premier post', userId: 1},
    });
    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post.title).toBe('Bonjour');
    expect(post.body).toBe('Mon premier post');
    expect(post.userId).toBe(1);
});
test('Get /user renvoie 10 utilisateurs', {tag: '@api'}, async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(response.status()).toBe(200);

    const users = await response.json(); 
    expect(users).toHaveLength(10);
    expect(users[0].name).toBe('Leanne Graham');
});
test('Get /albums/1 renvoie le 1er album', {tag: '@api'}, async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/albums/1');
    expect(response.status()).toBe(200);

    const album = await response.json();
    expect(album.id).toBe(1);
    expect(album.title).toBe('quidem molestiae enim');
});