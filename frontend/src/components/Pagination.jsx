import React from 'react';

export default function Pagination({ currentPage, totalPages, totalRecipes, limit, onPageChange, onLimitChange }) {
    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const startItem = (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, totalRecipes);

    return (
        <div className="pagination">
            <div className="pagination-info">
                Showing <strong>{startItem}</strong> to <strong>{endItem}</strong> of{' '}
                <strong>{totalRecipes}</strong> recipes
            </div>

            <div className="pagination-controls">
                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    <label className="form-label" style={{ margin: 0, whiteSpace: 'nowrap' }}>Per page:</label>
                    <select
                        value={limit}
                        onChange={(e) => onLimitChange(Number(e.target.value))}
                        className="form-select"
                        style={{ width: 'auto', minWidth: '100px' }}
                    >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>

                <div className="pagination-buttons">
                    <button
                        onClick={handlePrevious}
                        disabled={currentPage === 1}
                        className="btn btn-secondary"
                    >
                        ← Previous
                    </button>

                    <div style={{
                        padding: '0 var(--spacing-md)',
                        display: 'flex',
                        alignItems: 'center',
                        color: 'var(--text-secondary)',
                        fontWeight: 600
                    }}>
                        Page {currentPage} of {totalPages}
                    </div>

                    <button
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className="btn btn-secondary"
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    );
}
