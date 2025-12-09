// Vite에서는 import.meta.env를 사용하여 환경변수에 접근
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL 
  ? `${import.meta.env.VITE_API_BASE_URL}/todos`
  : 'http://localhost:5000/todos';

// 모든 할 일 조회
export const getTodos = async (filters = {}) => {
  const { completed, priority, sort = '-createdAt' } = filters;
  const params = new URLSearchParams();
  
  if (completed !== undefined) {
    params.append('completed', completed);
  }
  if (priority) {
    params.append('priority', priority);
  }
  if (sort) {
    params.append('sort', sort);
  }
  
  const queryString = params.toString();
  const url = queryString ? `${API_BASE_URL}?${queryString}` : API_BASE_URL;
  
  const response = await fetch(url);
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || '할 일 목록을 불러오는데 실패했습니다.');
  }
  
  return data.data;
};

// 특정 할 일 조회
export const getTodo = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`);
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || '할 일을 불러오는데 실패했습니다.');
  }
  
  return data.data;
};

// 할 일 생성
export const createTodo = async (todoData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todoData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || '할 일을 생성하는데 실패했습니다.');
  }
  
  return data.data;
};

// 할 일 수정
export const updateTodo = async (id, todoData) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todoData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || '할 일을 수정하는데 실패했습니다.');
  }
  
  return data.data;
};

// 할 일 삭제
export const deleteTodo = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || '할 일을 삭제하는데 실패했습니다.');
  }
  
  return data.data;
};
