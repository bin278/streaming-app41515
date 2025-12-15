javascript
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Check, 
  Trash2, 
  Edit2, 
  X, 
  Moon, 
  Sun,
  Tag,
  Filter
} from 'lucide-react';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState(['work', 'personal', 'shopping', 'health']);
  const [newCategory, setNewCategory] = useState('');
  const [showCategoryInput, setShowCategoryInput] = useState(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedDarkMode = localStorage.getItem('darkMode');
    const savedCategories = localStorage.getItem('categories');
    
    if (savedTodos) setTodos(JSON.parse(savedTodos));
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
    if (savedCategories) setCategories(JSON.parse(savedCategories));
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [todos, darkMode, categories]);

  const addTodo = () => {
    if (newTodo.trim() === '') return;
    
    const todo = {
      id: Date.now(),
      text: newTodo,
      completed: false,
      category: selectedCategory === 'all' ? 'personal' : selectedCategory,
      createdAt: new Date().toISOString()
    };
    
    setTodos([...todos, todo]);
    setNewTodo('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (editText.trim() === '') return;
    
    setTodos(todos.map(todo =>
      todo.id === editingId ? { ...todo, text: editText } : todo
    ));
    setEditingId(null);
    setEditText('');
  };

  const addCategory = () => {
    if (newCategory.trim() === '' || categories.includes(newCategory.toLowerCase())) return;
    
    setCategories([...categories, newCategory.toLowerCase()]);
    setNewCategory('');
    setShowCategoryInput(false);
  };

  const filteredTodos = selectedCategory === 'all' 
    ? todos 
    : todos.filter(todo => todo.category === selectedCategory);

  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    pending: todos.filter(todo => !todo.completed).length
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Todo List</h1>
            <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Stay organized and productive
            </p>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-full transition-all duration-200 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        <div className={`rounded-xl p-6 mb-8 ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                placeholder="What needs to be done?"
                className={`w-full px-4 py-3 rounded-lg border transition-colors ${darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`px-4 py-3 rounded-lg border transition-colors ${darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              
              <button
                onClick={addTodo}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Add
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter size={18} className={darkMode ? 'text-gray-400' : 'text-gray-600'} />
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Categories:</span>
            </div>
            
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full transition-colors ${selectedCategory === 'all' 
                ? 'bg-blue-600 text-white' 
                : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              All
            </button>
            
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors flex items-center gap-2 ${selectedCategory === category 
                  ? 'bg-blue-600 text-white' 
                  : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                <Tag size={14} />
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
            
            {showCategoryInput ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                  placeholder="New category"
                  className={`px-3 py-1 rounded border ${darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'}`}
                />
                <button
                  onClick={addCategory}
                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowCategoryInput(false);
                    setNewCategory('');
                  }}
                  className="p-1 rounded hover:bg-gray-700"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCategoryInput(true)}
                className={`px-4 py-2 rounded-full transition-colors flex items-center gap-2 ${darkMode 
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                <Plus size={14} />
                New Category
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
              <div className="text-sm font-medium opacity-80">Total</div>
              <div className="text-2xl font-bold">{stats.total}</div>
            </div>
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
              <div className="text-sm font-medium opacity-80">Completed</div>
              <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            </div>
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-yellow-50'}`}>
              <div className="text-sm font-medium opacity-80">Pending</div>
              <div className="text-2xl font-bold text-yellow-500">{stats.pending}</div>
            </div>
          </div>
        </div>

        <div className={`rounded-xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'}`}>
          {filteredTodos.length === 0 ? (
            <div className="p-12 text-center">
              <div className={`text-6xl mb-4 ${darkMode ? 'text-gray-700' : 'text-gray-300'}`}>📝</div>
              <h3 className="text-xl font-semibold mb-2">No todos found</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {selectedCategory === 'all' 
                  ? 'Add your first todo to get started!' 
                  : `No todos in the ${selectedCategory} category`}
              </p>
            </div>
          ) : (
            <ul>
              {filteredTodos.map(todo => (
                <li 
                  key={todo.id}
                  className={`border-b transition-colors ${darkMode 
                    ? 'border-gray-700 hover:bg-gray-750' 
                    : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${todo.completed 
                          ? 'bg-green-500 border-green-500' 
                          : darkMode ? 'border-gray-500 hover:border-green-500' : 'border-gray-300 hover:border-green-500'}`}
                      >
                        {todo.completed && <Check size={14} className="text-white" />}
                      </button>
                      
                      <div className="flex-1">
                        {editingId === todo.id ? (
                          <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                            className={`w-full px-2 py-1 ${darkMode 
                              ? 'bg-gray-700 text-white' 
                              : 'bg-white text-gray-900'} border-b border-blue-500 focus:outline-none`}
                            autoFocus
                          />
                        ) : (
                          <div>
                            <span className={`text-lg ${todo.completed 
                              ? 'line-through opacity-60' 
                              : ''}`}>
                              {todo.text}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-2 py-1 rounded-full ${darkMode 
                                ? 'bg-gray-700 text-gray-300' 
                                : 'bg-gray-200 text-gray-700'}`}>
                                {todo.category}
                              </span>
                              <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                {new Date(todo.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {editingId === todo.id ? (
                        <>
                          <button
                            onClick={saveEdit}
                            className="p-2 text-green-600 hover:bg-gray-700 rounded transition-colors"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => {
                              setEditingId(null);
                              setEditText('');
                            }}
                            className="p-2 text-red-600 hover:bg-gray-700 rounded transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(todo)}
                            className={`p-2 rounded transition-colors ${darkMode 
                              ? 'text-blue-400 hover:bg-gray-700' 
                              : 'text-blue-600 hover:bg-gray-100'}`}
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteTodo(todo.id)}
                            className={`p-2 rounded transition-colors ${darkMode 
                              ? 'text-red-400 hover:bg-gray-700' 
                              : 'text-red-600 hover:bg-gray-100'}`}
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <div className={`mt-8 text-sm text-center ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
          <p>Click on a todo to mark it as complete • Double-click to edit • Use categories to organize</p>
        </div>
      </div>
    </div>
  );
}

export default TodoApp;