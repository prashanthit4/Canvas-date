import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT || 6379),
});

function publishTest() {
  const shape = {
    id: 'shape-' + Date.now(),
    canvasId: process.argv[2] || 'canvasA',
    kind: 'rect',
    x: Math.random() * 500,
    y: Math.random() * 500,
    width: 50,
    height: 30,
    color: 'red',
    metadata: { foo: 'bar' },
  };

  redis.publish('canvas-updates', JSON.stringify(shape));
  console.log('Published', shape);
  process.exit(0);
}

publishTest();
