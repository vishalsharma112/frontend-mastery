import React, { useEffect, useState } from "react";
import Search_Items from "./Search_Items";
import styles from "./SearchItems.module.css";

const SearchBar = () => {
  const [loading, setLoading] = useState(false);
  const [inputVal, setInputValue] = useState("");
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch users
  const fetchData = async () => {
    try {
      setLoading(true);


      const response = await fetch("https://dummyjson.com/users");

      const result = await response.json();
  console.log(result)

      // only strings stored
      const names = result.users.map(
        (item) => item.firstName.toLowerCase()
      );

      setData(names);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchData();
  }, []);

  // typing handler
  const changeHandler = (value) => {
    setInputValue(value);

    const query = value.toLowerCase().trim();

    if (!query) {
      setFilterData([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = data.filter((user) =>
      user.includes(query)
    );

    setFilterData(filtered);
    setShowSuggestions(true);
  };

  // select suggestion
  const userSelect = (value) => {
    console.log(value);
    
    setInputValue(value);
    setFilterData([]);
    setShowSuggestions(false);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Search Users</h2>

      <input
        className={styles.input}
        value={inputVal}
        type="text"
        placeholder="Search users..."
        onChange={(e) => changeHandler(e.target.value)}
      />

      {loading && <p className={styles.loading}>Loading...</p>}

      {!loading &&
        showSuggestions &&
        filterData.length > 0 && (
          <Search_Items
            filterdata={filterData}
            userSelect={userSelect}
          />
        )}

      {!loading &&
        showSuggestions &&
        filterData.length === 0 &&
        inputVal.length > 0 && (
          <div className={styles.noResults}>
            No users found
          </div>
        )}
    </div>
  );
};

export default SearchBar;