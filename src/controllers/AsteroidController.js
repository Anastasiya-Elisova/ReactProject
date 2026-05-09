export class AsteroidController {
    static async getAsteroids() {
        const response = await fetch("https://neows-proxy.vercel.app/api/asteroids");
        const data = await response.json();

        const today = new Date().toISOString().split('T')[0];

        if (!data.near_earth_objects[today]) {
            return [];
        }

        return data.near_earth_objects[today].map(AsteroidController.mapAsteroid);
    }

    static mapAsteroid(asteroid) {
        // Получаем расстояние в километрах (как число)
        const distanceKmRaw = asteroid.close_approach_data?.[0]?.miss_distance?.kilometers;
        
        // Если расстояние есть — считаем дистанцию до Луны
        let distance = 'неизвестно';
        let distanceToMoon = 'неизвестно';
        
        if (distanceKmRaw) {
            const roundedKm = Math.round(distanceKmRaw).toLocaleString();
            distance = `${roundedKm} км`;
            
            // Расстояние до Луны ~384 400 км
            const moonDistance = 384400;
            const moonDistanceValue = (distanceKmRaw / moonDistance).toFixed(2);
            distanceToMoon = `${moonDistanceValue} лун`;
        }
        
        return {
            id: asteroid.id,
            name: asteroid.name,
            isDangerous: asteroid.is_potentially_hazardous_asteroid,
            distance: distance,           // "68 753 396 км"
            distanceToMoon: distanceToMoon, // "178.78 лун"
            size: asteroid.estimated_diameter.meters 
                ? `${Math.round((asteroid.estimated_diameter.meters.estimated_diameter_max + 
                    asteroid.estimated_diameter.meters.estimated_diameter_min) / 2)} м`
                : 'неизвестно',
            date: asteroid.close_approach_data?.[0]?.close_approach_date || 'неизвестно'
        };
    }

    static async getAsteroidById(id) {
    const response = await fetch(`https://neows-proxy.vercel.app/api/asteroids/${id}`);
    const data = await response.json();
    
    return {
        id: data.id,
        name: data.name,
        isDangerous: data.is_potentially_hazardous_asteroid,
        diameter: data.estimated_diameter.meters 
            ? ((data.estimated_diameter.meters.estimated_diameter_max + 
                data.estimated_diameter.meters.estimated_diameter_min) / 2).toFixed(2)
            : 'неизвестно',
        approaches: data.close_approach_data.map(approach => ({
            date: approach.close_approach_date,
            fullDate: approach.close_approach_date_full,
            distance: Math.round(approach.miss_distance.kilometers).toLocaleString(),
            speed: Math.round(approach.relative_velocity.kilometers_per_hour).toLocaleString(),
            orbitingBody: approach.orbiting_body
        }))
    };
}
}