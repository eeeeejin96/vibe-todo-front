import './TodoFilters.css';

function TodoFilters({ filters, onFilterChange, onSortChange }) {
  return (
    <div className="todo-filters">
      <div className="filter-group">
        <label htmlFor="completed-filter">완료 여부</label>
        <select
          id="completed-filter"
          value={filters.completed || ''}
          onChange={(e) => onFilterChange('completed', e.target.value || undefined)}
        >
          <option value="">전체</option>
          <option value="true">완료됨</option>
          <option value="false">미완료</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label htmlFor="priority-filter">우선순위</label>
        <select
          id="priority-filter"
          value={filters.priority || ''}
          onChange={(e) => onFilterChange('priority', e.target.value || undefined)}
        >
          <option value="">전체</option>
          <option value="high">높음</option>
          <option value="medium">보통</option>
          <option value="low">낮음</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label htmlFor="sort-filter">정렬</label>
        <select
          id="sort-filter"
          value={filters.sort || '-createdAt'}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="-createdAt">최신순</option>
          <option value="createdAt">오래된순</option>
          <option value="priority">우선순위순</option>
          <option value="-priority">우선순위 역순</option>
        </select>
      </div>
    </div>
  );
}

export default TodoFilters;

