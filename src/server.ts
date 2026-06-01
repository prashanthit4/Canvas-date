import { createServer } from 'graphql-yoga';
import { makeExecutableSchema } from '@graphql-tools/schema';
import Redis from 'ioredis';
import { RedisPubSub } from 'graphql-redis-subscriptions';
import typeDefs from './schema';
import { createResolvers, PUBSUB_EVENT } from './resolvers';

const REDIS_OPTIONS = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT || 6379),
  retryStrategy: (times: number) => Math.min(1000 * times, 30000),
};

const publisher = new Redis(REDIS_OPTIONS);
const subscriber = new Redis(REDIS_OPTIONS);

const pubsub = new RedisPubSub({ publisher, subscriber });

const schema = makeExecutableSchema({
  typeDefs: (typeDefs as any).loc?.source?.body ?? typeDefs,
  resolvers: createResolvers(pubsub) as any,
});

const redisBridge = new Redis(REDIS_OPTIONS);
redisBridge.subscribe('canvas-updates', (err) => {
  if (err) console.error('Failed to subscribe to canvas-updates', err);
  else console.log('Subscribed to canvas-updates channel');
});

redisBridge.on('message', (_channel, message) => {
  try {
    const shape = JSON.parse(message);
    pubsub.publish(PUBSUB_EVENT, { canvasShapeUpdated: shape });
  } catch (e) {
    console.error('Invalid message on canvas-updates:', e);
  }
});

const server = createServer({ schema, logging: true });

const port = Number(process.env.PORT || 4000);
server.start({ port }).then(() => {
  console.log(`GraphQL server running at http://localhost:${port}`);
});
