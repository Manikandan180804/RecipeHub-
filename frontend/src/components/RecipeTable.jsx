import React, { useState } from 'react';

function RecipeRow({ recipe }) {
    const [expanded, setExpanded] = useState(false);

    const formatNutrientLabel = (key) => {
        const labels = {
            calories: 'Calories',
            carbohydrateContent: 'Carbs',
            cholesterolContent: 'Cholesterol',
            fiberContent: 'Fiber',
            proteinContent: 'Protein',
            saturatedFatContent: 'Sat. Fat',
            sodiumContent: 'Sodium',
            sugarContent: 'Sugar',
            fatContent: 'Total Fat',
            unsaturatedFatContent: 'Unsat. Fat',
        };
        return labels[key] || key;
    };

    return (
        <>
            <tr>
                <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                        {recipe.title}
                    </div>
                    {recipe.description && (
                        <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                            {recipe.description.substring(0, 100)}
                            {recipe.description.length > 100 ? '...' : ''}
                        </div>
                    )}
                </td>
                <td>
                    <span className="badge badge-cuisine">{recipe.cuisine}</span>
                </td>
                <td>
                    {recipe.rating ? (
                        <div className="rating">
                            <span className="rating-star">★</span>
                            <span>{recipe.rating.toFixed(1)}</span>
                        </div>
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>N/A</span>
                    )}
                </td>
                <td>
                    {recipe.total_time ? (
                        <span>{recipe.total_time} min</span>
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>N/A</span>
                    )}
                </td>
                <td style={{ textAlign: 'center' }}>
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="expand-btn"
                        title={expanded ? "Hide" : "Show"}
                    >
                        {expanded ? '▼' : '▶'}
                    </button>
                </td>
            </tr>

            {expanded && (
                <tr className="expandable-row">
                    <td colSpan={5}>
                        <div className="expandable-content">
                            <h4 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>
                                📊 Nutritional Information
                            </h4>

                            {recipe.nutrients && Object.keys(recipe.nutrients).length > 0 ? (
                                <div className="nutrients-grid">
                                    {Object.entries(recipe.nutrients).map(([key, value]) => (
                                        <div key={key} className="nutrient-item">
                                            <div className="nutrient-label">{formatNutrientLabel(key)}</div>
                                            <div className="nutrient-value">{value}</div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>No nutritional information available</p>
                            )}

                            {recipe.serves && (
                                <div style={{ marginTop: 'var(--spacing-lg)', color: 'var(--text-secondary)' }}>
                                    <strong>Serves:</strong> {recipe.serves}
                                </div>
                            )}
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
}

export default function RecipeTable({ recipes, loading }) {
    if (loading) {
        return (
            <div className="table-container">
                <div className="loading">
                    <div className="spinner"></div>
                    <span style={{ marginLeft: 'var(--spacing-md)' }}>Loading recipes...</span>
                </div>
            </div>
        );
    }

    if (!recipes || recipes.length === 0) {
        return (
            <div className="table-container">
                <div className="empty-state">
                    <h3>No recipes found</h3>
                    <p>Try adjusting your filters or search criteria</p>
                </div>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        <th style={{ width: '40%' }}>Recipe</th>
                        <th style={{ width: '20%' }}>Cuisine</th>
                        <th style={{ width: '15%' }}>Rating</th>
                        <th style={{ width: '15%' }}>Total Time</th>
                        <th style={{ width: '10%', textAlign: 'center' }}>Details</th>
                    </tr>
                </thead>
                <tbody>
                    {recipes.map((recipe) => (
                        <RecipeRow key={recipe.id} recipe={recipe} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
