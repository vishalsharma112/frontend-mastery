import React, { useEffect, useState } from "react";
import styles from "./Github.module.css";

const Github = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("kirti");
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const url = `https://api.github.com/users/${name}`;
      const res = await fetch(url);
      const result = await res.json();

      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submitHandler = () => {
    fetchData();
  };

  return (
    <div className={styles.wrapper}>
      {loading ? (
        <div className={styles.loader}>Loading...</div>
      ) : (
        <div className={styles.container}>
          <h2>Search GitHub User</h2>

          <div className={styles.searchbar}>
            <input
              type="text"
              className={styles.search_input}
              placeholder="Enter username..."
              onChange={(e) => setName(e.target.value)}
              value={name}
            />

            <button
              onClick={submitHandler}
              className={styles.search_btn}
            >
              Search
            </button>
          </div>

          {data?.message ? (
            <p className={styles.error}>User not found</p>
          ) : (
            data && (
              <div className={styles.profile_container}>
                <img
                  src={data.avatar_url}
                  alt="user"
                  className={styles.user_image}
                />

                <div className={styles.user_details}>
                  <h3>
                    Joined:{" "}
                    {data.created_at
                      ? new Date(data.created_at).toDateString()
                      : "-"}
                  </h3>

                  <h3>Repos: {data.public_repos}</h3>
                  <h3>Followers: {data.followers}</h3>
                  <h3>Following: {data.following}</h3>

                  <a
                    href={data.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    Visit Profile
                  </a>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Github;