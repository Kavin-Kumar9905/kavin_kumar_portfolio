export default function FilterBar({ activeCategory, onFilterChange }) {
    const categories = ["all", "coffee", "tea", "pastries", "merch", "food", "baked"];

    return (
        <div className="filter-bar mb-4 text-center">
            {categories.map((cat) => (
                <button
                    key={cat}
                    type="button"
                    className={`btn btn-outline-secondary filter-btn ${activeCategory === cat ? "active" : ""}`}
                    onClick={() => onFilterChange(cat)}
                >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
            ))}
        </div>
    );
}