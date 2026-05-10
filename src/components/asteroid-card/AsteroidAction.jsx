import { useState, useEffect } from 'react';
import { useAsteroids } from '../../context/AsteroidContext';
import styles from './AsteroidAction.module.css';

export const AsteroidAction = ({ asteroid }) => {
  const { state, dispatch } = useAsteroids();
  
  // Проверяем, отобран ли этот астероид глобально
  const isSelected = state.selectedAsteroids.some(a => a.id === asteroid.id);
  
  // Локальное состояние для кнопки
  const [isDestroyed, setIsDestroyed] = useState(isSelected);

  useEffect(() => {
    setIsDestroyed(isSelected);
  }, [isSelected]);

  const handleToggle = () => {
    // Переключаем состояние
    const newState = !isDestroyed;
    setIsDestroyed(newState);
    
    // Отправляем действие в контекст
    dispatch({ type: 'TOGGLE_SELECT', asteroid });
  };

  return (
    <div className={styles.container}>
      <div>Оценка:</div>
      <div>{asteroid?.isDangerous ? 'Опасен' : 'Не опасен'}</div>
      <button 
        onClick={handleToggle}
        className={isDestroyed ? styles.selected : styles.button}
      >
        {isDestroyed ? 'Отобран' : 'На уничтожение'}
      </button>
    </div>
  );
};