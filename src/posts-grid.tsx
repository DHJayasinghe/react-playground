import { use, useEffect, useState } from "react";
import { fetchDataPromise } from "./app/fetch-data-promise";

export default function PostsGrid() {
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
        <table>
          <tbody>
            {data.map((post: { id: number; title: string; body: string }) => (
              <tr key={post.id}>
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
