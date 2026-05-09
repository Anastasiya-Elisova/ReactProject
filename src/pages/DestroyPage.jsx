import { useAsteroids } from '../context/AsteroidContext';
import { AsteroidCard } from '../components/asteroid-card/AsteroidCard';
import styles from './DestroyPage.module.css';

export const DestroyPage = () => {
  const { state } = useAsteroids();
  const { selectedAsteroids } = state;

  if (selectedAsteroids.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>Нет отобранных астероидов</h2>
        <p>Вернитесь на главную и выберите астероиды для уничтожения</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>Отобранные астероиды ({selectedAsteroids.length})</h1>
      <div className={styles.list}>
        {selectedAsteroids.map((asteroid, index) => (
          <AsteroidCard 
            key={asteroid.id}
            asteroid={asteroid}
            imageType="destroy"
          />
        ))}
      </div>
    </div>
  );
};