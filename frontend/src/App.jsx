import React, { useState, useEffect } from 'react';
import { recipeAPI } from './services/api';
import RecipeTable from './components/RecipeTable';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import './index.css';

function App() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalRecipes, setTotalRecipes] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [activeFilters, setActiveFilters] = useState({});
    const [hasActiveFilters, setHasActiveFilters] = useState(false);

    const fetchRecipes = async () => {
        setLoading(true);
        setError(null);

        try {
            let response;

            if (hasActiveFilters) {
                response = await recipeAPI.searchRecipes({
                    ...activeFilters,
                    page: currentPage,
                    limit: limit,
                });
            } else {
                response = await recipeAPI.getRecipes({
                    page: currentPage,
                    limit: limit,
                    sort: 'rating',
                    order: 'desc',
                });
            }

            setRecipes(response.recipes);
            setTotalRecipes(response.total);
            setTotalPages(response.pages);
        } catch (err) {
            setError(err.message || 'Failed to fetch recipes');
            console.error('Error fetching recipes:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecipes();
    }, [currentPage, limit, hasActiveFilters, activeFilters]);

    const handleFilterChange = (filters) => {
        const hasFilters = Object.values(filters).some(value => value !== '');
        setHasActiveFilters(hasFilters);
        setActiveFilters(filters);
        setCurrentPage(1);
    };

    const handleClearFilters = () => {
        setActiveFilters({});
        setHasActiveFilters(false);
        setCurrentPage(1);
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLimitChange = (newLimit) => {
        setLimit(newLimit);
        setCurrentPage(1);
    };

    return (
        <div className="app">
            <header className="header">
                <div className="container">
                    <h1>🍳 Recipe Explorer</h1>
                    <p>Discover and explore delicious recipes from around the world</p>
                </div>
            </header>

            <main className="container">
                <Filters
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                />


                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--spacing-lg)',
                        marginBottom: 'var(--spacing-xl)',
                        color: '#fca5a5'
                    }}>
                        <strong>Error:</strong> {error}
                    </div>
                )}

                <RecipeTable recipes={recipes} loading={loading} onFavoriteChange={fetchRecipes} />

                {!loading && recipes.length > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalRecipes={totalRecipes}
                        limit={limit}
                        onPageChange={handlePageChange}
                        onLimitChange={handleLimitChange}
                    />
                )}
            </main>

            <footer style={{
                marginTop: 'auto',
                padding: 'var(--spacing-xl)',
                textAlign: 'center',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-color)',
                marginTop: 'var(--spacing-2xl)'
            }}>
                <p>Built with React, FastAPI, and ❤️</p>
            </footer>
        </div>
    );
}

export default App;
