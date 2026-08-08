const redis = require('redis');

const client = redis.createClient({
  url: process.env.REDIS_URL,
});

client.on('error', err => {
  console.log('Redis Error:', err);
});

const connectRedis = async () => {
  try {
    await client.connect();
    console.log('Redis connected successfully');
  } catch (error) {
    console.log('Redis connection failed:', error.message);
  }
};

connectRedis();

module.exports = client;
