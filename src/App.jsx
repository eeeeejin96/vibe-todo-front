import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/todoApi';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    completed: undefined,
    priority: undefined,
    sort: '-createdAt',
  });

  // 할 일 목록 불러오기
  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTodos(filters);
      setTodos(data);
    } catch (err) {
      setError(err.message || '할 일 목록을 불러오는데 실패했습니다.');
      console.error('할 일 목록 불러오기 오류:', err);
    } finally {
      setLoading(false);
    }
  };

  // 필터 변경 시 할 일 목록 다시 불러오기
  useEffect(() => {
    fetchTodos();
  }, [filters.completed, filters.priority, filters.sort]);

  // 할 일 추가
  const handleAddTodo = async (todoData) => {
    setError('');
    try {
      await createTodo(todoData);
      await fetchTodos(); // 목록 새로고침
    } catch (err) {
      setError(err.message || '할 일을 추가하는데 실패했습니다.');
      console.error('할 일 추가 오류:', err);
    }
  };

  // 할 일 수정
  const handleUpdateTodo = async (id, todoData) => {
    setError('');
    try {
      await updateTodo(id, todoData);
      await fetchTodos(); // 목록 새로고침
    } catch (err) {
      setError(err.message || '할 일을 수정하는데 실패했습니다.');
      console.error('할 일 수정 오류:', err);
    }
  };

  // 할 일 완료 상태 토글
  const handleToggleComplete = async (id, completed) => {
    setError('');
    try {
      await updateTodo(id, { completed });
      await fetchTodos(); // 목록 새로고침
    } catch (err) {
      setError(err.message || '할 일 상태를 변경하는데 실패했습니다.');
      console.error('할 일 상태 변경 오류:', err);
    }
  };

  // 할 일 삭제
  const handleDeleteTodo = async (id) => {
    if (!window.confirm('정말로 이 할 일을 삭제하시겠습니까?')) {
      return;
    }

    setError('');
    try {
      await deleteTodo(id);
      await fetchTodos(); // 목록 새로고침
    } catch (err) {
      setError(err.message || '할 일을 삭제하는데 실패했습니다.');
      console.error('할 일 삭제 오류:', err);
    }
  };

  // 필터 변경
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // 정렬 변경
  const handleSortChange = (sort) => {
    setFilters(prev => ({
      ...prev,
      sort,
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>할 일 관리</h1>
        <p>할 일을 추가, 수정, 삭제하고 관리하세요</p>
      </header>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div className="app-content">
        <div className="add-section">
          <h2>새 할 일 추가</h2>
          <TodoForm onSubmit={handleAddTodo} />
        </div>

        <div className="todos-section">
          <div className="section-header">
            <h2>할 일 목록</h2>
            <button
              className="btn-refresh"
              onClick={fetchTodos}
              disabled={loading}
            >
              {loading ? '로딩 중...' : '새로고침'}
            </button>
          </div>

          <TodoFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSortChange={handleSortChange}
          />

          {loading ? (
            <div className="loading-state">로딩 중...</div>
          ) : (
            <TodoList
              todos={todos}
              onToggleComplete={handleToggleComplete}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
