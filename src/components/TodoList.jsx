import { useState } from 'react';
import './TodoList.css';

function TodoList({ todos, onToggleComplete, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
  });

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>할 일이 없습니다. 새로운 할 일을 추가해보세요!</p>
      </div>
    );
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high':
        return '높음';
      case 'medium':
        return '보통';
      case 'low':
        return '낮음';
      default:
        return priority;
    }
  };

  const handleEditClick = (todo) => {
    if (todo.completed) return;
    setEditingId(todo._id);
    setEditFormData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({
      title: '',
      description: '',
      priority: 'medium',
    });
  };

  const handleSaveEdit = (id) => {
    if (!editFormData.title.trim()) {
      alert('할 일 제목은 필수입니다.');
      return;
    }
    onUpdate(id, editFormData);
    setEditingId(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="todo-list">
      {todos.map((todo) => {
        const isEditing = editingId === todo._id;

        return (
          <div
            key={todo._id}
            className={`todo-item ${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
          >
            {isEditing ? (
              <div className="todo-edit-form">
                <div className="edit-form-row">
                  <input
                    type="text"
                    name="title"
                    value={editFormData.title}
                    onChange={handleEditChange}
                    placeholder="할 일 제목"
                    className="edit-input-title"
                  />
                  <select
                    name="priority"
                    value={editFormData.priority}
                    onChange={handleEditChange}
                    className="edit-select-priority"
                  >
                    <option value="low">낮음</option>
                    <option value="medium">보통</option>
                    <option value="high">높음</option>
                  </select>
                </div>
                <textarea
                  name="description"
                  value={editFormData.description}
                  onChange={handleEditChange}
                  placeholder="설명 (선택사항)"
                  className="edit-textarea-description"
                  rows="2"
                />
                <div className="edit-actions">
                  <button
                    className="btn-save"
                    onClick={() => handleSaveEdit(todo._id)}
                  >
                    저장
                  </button>
                  <button
                    className="btn-cancel"
                    onClick={handleCancelEdit}
                  >
                    취소
                  </button>
                </div>
              </div>
            ) : (
              <div className="todo-content">
                <div className="todo-header">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggleComplete(todo._id, !todo.completed)}
                    className="todo-checkbox"
                  />
                  <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
                    {getPriorityLabel(todo.priority)}
                  </span>
                  <h3 className="todo-title">{todo.title}</h3>
                </div>
                
                {todo.description && (
                  <p className="todo-description">{todo.description}</p>
                )}
                
                <div className="todo-footer">
                  <div className="todo-actions">
                    <button
                      className="btn-edit"
                      onClick={() => handleEditClick(todo)}
                      disabled={todo.completed}
                    >
                      수정
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDelete(todo._id)}
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default TodoList;
