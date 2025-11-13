import React, { useEffect, useState } from "react";
import AddCategory from "./AddCategory";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  // Handler for adding a new category
  const handleAddCategory = (newCategory) => {
    setCategories([...categories, newCategory]);
  };

  return (
    <div>
      <h2>Categories</h2>

      {/* AddCategory form */}
      <AddCategory onAdd={handleAddCategory} />

      {/* Display categories */}
      <ul>
        {categories.length === 0 && <li>No categories found</li>}
        {categories.map((cat) => (
          <li key={cat._id}>{cat.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;
