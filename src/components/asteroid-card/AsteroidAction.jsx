import styles from "./AsteroidAction.module.css";
export const AsteroidAction = () => {
  return (
    <div categoryName={styles.container}>
      <div>Оценка:</div>
      <div> Не опасен</div>
      <button categoryName={styles.button}>На уничтожение</button>
    </div>
  );
};