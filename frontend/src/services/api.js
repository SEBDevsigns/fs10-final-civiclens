// const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const API_BASE_URL = 'http://localhost:4000';


export const UI_HOST_PORT = "http://localhost:5173/";


export function getToken() {
  return localStorage.getItem('civiclensToken');
}

export function getCurrentUser() {
  const rawUser = localStorage.getItem('civiclensUser');
  return rawUser ? JSON.parse(rawUser) : null;
}

export function logout() {
  localStorage.removeItem('civiclensToken');
  localStorage.removeItem('civiclensUser');
}

async function request(path, options = {}) {
  const token = getToken();

  // console.log(token);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
    // throw new Error(data.message);
  }

  return data;
}

export async function registerUser(formData) {
  const data = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
  console.log(data);

  // localStorage.setItem('civiclensToken', data.tokenRegister);
  // localStorage.setItem('civiclensUser', JSON.stringify(data.user));
  // return data;
}

export async function loginUser(formData) {

  console.log('formData from loginUser function..');
  console.log(formData);

  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
  let userData = {
    'id': data.user.id,
    'fullName': data.user.fullName
  };
  // console.log(userData);

  // console.log(data);

  localStorage.setItem('civiclensToken', data.tokenLogin);
  localStorage.setItem('civiclensUser', JSON.stringify(userData));
  return data;
}

export async function getFilterIssues(filters = {}) {
  const params = new URLSearchParams();

  // console.log(`filters sent to getIssues in api.js are`);
  // console.log(filters.category);

  if (filters.category) params.set('category', filters.category);
  if (filters.status) params.set('status', filters.status);

  const query = params.toString() ? `?${params.toString()}` : '';
  // console.log(query);

  return request(`/api/issues/filter${query}`);
}

export async function getIssues(filters = {}) {

  console.log(filters);

  const params = new URLSearchParams();

  if (filters.category) params.set("category", filters.category);
  if (filters.status) params.set("status", filters.status);

  // console.log(params.has('category'));
  let categoryIdParam = params.get('category');
  let statusIdParam = params.get('status');

  console.log(categoryIdParam, statusIdParam);

  // console.log(params.toString());

  const query = params.toString() ? `?${params.toString()}` : "";

  // const res = await fetch(`http://localhost:4000/api/issues${query}`);
  const res = await request(`/api/issues${query}`);
  // console.log(res.body);

  if (!res.ok) {
    throw new Error("Failed to fetch issues");
  }

  return res.json();
}

export async function getAllIssues() {

  const issues = await request('/api/issues', {
    method: 'GET'
  });
  // console.log(issues);
  return issues;

}
export async function getAllCategories() {

  const categories = await request('/api/lookups/category', {
    method: 'GET'
  });
  // console.log(categories);
  return categories;

}

export async function getOneCategory(id) {

  return request(`/api/lookups/category/${id}`);
}

export async function getAllStatuses() {

  const statuses = await request('/api/lookups/status', {
    method: 'GET'
  });
  // console.log(statuses);
  return statuses;

}

export async function getOneStatus(id) {

  return request(`/api/lookups/status/${id}`);
}


export async function getIssue(id) {
  return request(`/api/issues/${id}`);
}

export async function getIssueByIdLookUps(id) {
  return request(`/api/issues/${id}`);
}

export async function createIssue(issue) {
  return request('/api/issues', {
    method: 'POST',
    body: JSON.stringify(issue)
  });
}

export async function updateIssue(id, issue) {
  console.log(issue);
  console.log(id);

  return request(`/api/issues/${id}`, {
    method: 'PUT',
    body: JSON.stringify(issue)
  });
}

export async function deleteIssue(id) {
  return request(`/api/issues/${id}`, { method: 'DELETE' });
}
