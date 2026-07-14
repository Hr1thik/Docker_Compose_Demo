
const express = require('express');
const redis = require('redis');

const app = express();
// 'redis-server' matches the service name we will define in docker-compose.yml
const client = redis.createClient({
    url: 'redis://redis-server:6379'
});

client.on('error', (err) => console.log('Redis Client Error', err));

async function start() {
    await client.connect();
    
    // Initialize visits if not exists
    const visits = await client.get('visits');
    if (!visits) {
        await client.set('visits', 0);
    }

    app.get('/', async (req, res) => {
        const visits = await client.incr('visits');
        res.send('Number of visits is ' + visits);
    });

    app.listen(8081, () => {
        console.log('Listening on port 8081');
    });
}

start();














