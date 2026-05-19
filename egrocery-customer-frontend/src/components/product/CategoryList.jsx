import React from "react";
import { CATEGORIES } from "../../utils/constants";

const CATEGORY_ICONS = {
  "All Categories": "🛒",
  "Vegetables": "🥦",
  "Fruits": "🍎",
  "Medicines & Health": "💊",
  "Dairy & Eggs": "🥛",
  "Rice & Grains": "🌾",
  "Beverages": "🧃",
  "Snacks & Bakery": "🍞",
  "Spices & Condiments": "🌶️",
  "Cleaning & Household": "🧹",
  "Personal Care": "🧴",
};

const CategoryList = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="category-list">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          className={`category-item ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category)}
        >
          {CATEGORY_ICONS[category]} {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryList;
