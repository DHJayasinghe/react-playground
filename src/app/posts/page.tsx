"use client";
import { useEffect, useState } from "react";
import { fetchDataPromise } from "../fetch-data-promise";

export default function Posts() {
  const [data, setData] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchDataPromise("https://jsonplaceholder.typicode.com/posts")
      .then((posts) => setData(posts))
      .catch((error) =>
        setErrorMessage(error.message || "Failed to load posts")
      );
  }, []);

  return (
    <>
      <div>
        <p style={{ color: "red" }}>{errorMessage}</p>
        <table className="table table-striped-columns">
          <thead>
            <tr>
              <th scope="col">Id</th>
              <th scope="col">Title</th>
              <th scope="col">Body</th>
            </tr>
          </thead>
          <tbody>
            {data.map((post: { id: number; title: string; body: string }) => (
              <tr key={post.id}>
                <th scope="row">{post.id}</th>
                <td>{post.title}</td>
                <td>{post.body}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
