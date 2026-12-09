const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);
  return response.json();
}

export async function getUsers(signal) {
  const users = await request('/users', signal);
  if (!Array.isArray(users)) throw new Error('The server did not return a contact list.');
  return users;
}

export async function getUser(id, signal) {
  if (!Number.isInteger(id) || id < 1) throw new Error('Invalid contact ID.');
  const user = await request(`/users/${id}`, signal);
  if (user?.id !== id) throw new Error('The server did not return the selected contact.');
  return user;
}
