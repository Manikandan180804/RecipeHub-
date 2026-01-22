import React, { useState } from 'react';

export default function Filters({ onFilterChange, onClearFilters }) {
    const [filters, setFilters] = useState({
        title: '',
        cuisine: '',
        calories: '',
        total_time: '',
        rating: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleClear = () => {
        const clearedFilters = {
            title: '',
            cuisine: '',
            calories: '',
            total_time: '',
            rating: '',
        };
        setFilters(clearedFilters);
        onClearFilters();
    };

    return (
        <div className="filters">
            <h3>🔍 Search & Filter Recipes</h3>

            <div className="filter-grid">
                <div className="form-group">
                    <label className="form-label">Title Search</label>
                    <input
                        type="text"
                        name="title"
                        value={filters.title}
                        onChange={handleChange}
                        placeholder="Search by title..."
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Cuisine</label>
                    <input
                        type="text"
                        name="cuisine"
                        value={filters.cuisine}
                        onChange={handleChange}
                        placeholder="e.g., Southern Recipes"
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Calories</label>
                    <input
                        type="text"
                        name="calories"
                        value={filters.calories}
                        onChange={handleChange}
                        placeholder="e.g., <=400"
                        className="form-input"
                    />
                    <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)' }}>
                        Use: &lt;=400, &gt;=200, etc.
                    </small>
                </div>

                <div className="form-group">
                    <label className="form-label">Total Time (min)</label>
                    <input
                        type="text"
                        name="total_time"
                        value={filters.total_time}
                        onChange={handleChange}
                        placeholder="e.g., <=30"
                        className="form-input"
                    />
                    <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)' }}>
                        Use: &lt;=30, &gt;=60, etc.
                    </small>
                </div>

                <div className="form-group">
                    <label className="form-label">Rating</label>
                    <input
                        type="text"
                        name="rating"
                        value={filters.rating}
                        onChange={handleChange}
                        placeholder="e.g., >=4.5"
                        className="form-input"
                    />
                    <small style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-xs)' }}>
                        Use: &gt;=4.5, &lt;=3, etc.
                    </small>
                </div>

                <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button onClick={handleClear} className="btn btn-secondary" style={{ width: '100%' }}>
                        Clear Filters
                    </button>
                </div>
            </div>
        </div>
    );
}
