import { RedisPubSub } from 'graphql-redis-subscriptions';
import { withFilter } from 'graphql-subscriptions';
import GraphQLJSON from 'graphql-type-json';

export const PUBSUB_EVENT = 'CANVAS_SHAPE_UPDATED';

export function createResolvers(pubsub: RedisPubSub) {
  return {
    JSON: GraphQLJSON,
    Subscription: {
      canvasShapeUpdated: {
        subscribe: withFilter(
          () => pubsub.asyncIterator([PUBSUB_EVENT]),
          (payload: any, variables: { canvasId: string }) => {
            const shape = payload.canvasShapeUpdated;
            return String(shape?.canvasId) === String(variables.canvasId);
          }
        )
      }
    }
  } as const;
}
