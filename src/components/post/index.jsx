import { useParams, useNavigate, useLocation } from "react-router-dom";
import styles from "./Post.module.css";

const posts = [
  { id: 1, title: "Статья 1", content: "Содержание статьи 1..." },
  { id: 2, title: "Статья 2", content: "Содержание статьи 2..." },
  { id: 3, title: "Статья 3", content: "Содержание статьи 3..." },
];

const Post = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Статья не найдена</p>;

  return (
    <div className={styles.post}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>

      <p className={styles.path}>
        Текущий путь: {location.pathname}
      </p>

      <button
        className={styles.button}
        onClick={() => navigate("/articles")}
      >
        Назад
      </button>
    </div>
  );
};

export default Post;
