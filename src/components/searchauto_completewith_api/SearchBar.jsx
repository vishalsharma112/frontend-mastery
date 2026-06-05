import React, { useEffect, useState } from "react";
import Search_Items from "./Search_Items";
import styles from "./SearchItems.module.css";

const SearchBar = () => {
  const [loading, setLoading] = useState(false);
  const [inputVal, setInputValue] = useState("");
  const [data, setData] = useState([]);
  const [filterdata, setFilterData] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://dummyjson.com/users");
      const result = await response.json();

      const names = result.users.map((item) =>
        item.firstName.toLowerCase()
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

  const userSelect = (event) => {
    setInputValue(event.target.innerText);
    setFilterData([]);
    setShowSuggestions(false);
  };

  const changeHandler = (value) => {
    const query = value.toLowerCase();
    setInputValue(query);

    if (query.length >= 1) {
      const filtered = data.filter((user) =>
        user.includes(query)
      );

      setFilterData(filtered);
      setShowSuggestions(true);
    } else {
      setFilterData([]);
      setShowSuggestions(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Search Users</h2>

      <input
        className={styles.input}
        value={inputVal}
        type="text"
        placeholder="Enter Keyword To Search...."
        onChange={(e) => changeHandler(e.target.value)}
      />

      {loading && (
        <p className={styles.loading}>Loading...</p>
      )}

      {!loading &&
        showSuggestions &&
        filterdata.length > 0 && (
          <Search_Items
            filterdata={filterdata}
            userSelect={userSelect}
          />
        )}

      {!loading &&
        showSuggestions &&
        filterdata.length === 0 &&
        inputVal.length > 1 && (
          <div className={styles.noResults}>
            No users found
          </div>
        )}
    </div>
  );
};

export default SearchBar;
