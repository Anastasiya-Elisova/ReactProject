import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AsteroidController } from '../controllers/AsteroidController';
import styles from './AsteroidDetailPage.module.css';

export const AsteroidDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [asteroid, setAsteroid] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadAsteroid = async () => {
            try {
                const data = await AsteroidController.getAsteroidById(id);
                setAsteroid(data);
            } catch (error) {
                console.error('Ошибка загрузки:', error);
            } finally {
                setLoading(false);
            }
        };
        loadAsteroid();
    }, [id]);

    if (loading) return <div className={styles.loading}>Загрузка...</div>;
    if (!asteroid) return <div className={styles.error}>Астероид не найден</div>;

    return (
        <div className={styles.container}>
            <button className={styles.backBtn} onClick={() => navigate(-1)}>← Назад</button>
            
            <div className={styles.header}>
                <h1>{asteroid.name}</h1>
                <div className={styles.badge}>
                    ID: {asteroid.id}
                </div>
                <div className={`${styles.danger} ${asteroid.isDangerous ? styles.dangerous : styles.safe}`}>
                    {asteroid.isDangerous ? '⚠️ Опасен' : '✅ Безопасен'}
                </div>
            </div>

            <div className={styles.info}>
                <div className={styles.row}>
                    <span className={styles.label}>Диаметр:</span>
                    <span>{asteroid.diameter} м</span>
                </div>
            </div>

            <h2>История сближений</h2>
            <div className={styles.approaches}>
                {asteroid.approaches.map((approach, idx) => (
                    <div key={idx} className={styles.approachCard}>
                        <div className={styles.approachDate}>
                            <strong>Дата:</strong> {approach.date}
                        </div>
                        <div className={styles.detail}>
                            <span>Полная дата:</span> {approach.fullDate}
                        </div>
                        <div className={styles.detail}>
                            <span>Дистанция:</span> {approach.distance} км
                        </div>
                        <div className={styles.detail}>
                            <span>Скорость:</span> {approach.speed} км/ч
                        </div>
                        <div className={styles.detail}>
                            <span>Орбита:</span> {approach.orbitingBody}
                        </div>
                    </div>
                ))}
            </div>

       
        </div>
    );
};