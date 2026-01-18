import styles from "./home.module.css";

const Home = () => {
  return (
    <div className={styles.home}>
      <h1>Добро пожаловать в блог</h1>
      <p>Это простой блог на React с React Router.</p>
    </div>
  );
};

export default Home;
