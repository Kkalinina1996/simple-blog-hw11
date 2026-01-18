import { Link, useNavigate } from "react-router-dom";
import styles from "./Posts.module.css";

const posts = [
  { id: 1, title: "Первая статья" },
  { id: 2, title: "Вторая статья" },
  { id: 3, title: "Третья статья" },
];

const Posts = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.posts}>
      <h2>Список статей</h2>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>

      <button
  className={styles.button}
  onClick={() => navigate("/")}
>
  На главную
</button>

    </div>
  );
};

export default Posts;
