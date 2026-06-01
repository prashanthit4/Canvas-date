import { gql } from 'graphql-tag';

export const typeDefs = gql`
  directive @key(fields: String!) on OBJECT | INTERFACE

  scalar JSON

  type Shape @key(fields: "id") {
    id: ID!
    canvasId: ID!
    kind: String!
    x: Float!
    y: Float!
    width: Float
    height: Float
    color: String
    metadata: JSON
  }

  extend type Query {
    _empty: String
  }

  extend type Subscription {
    canvasShapeUpdated(canvasId: ID!): Shape!
  }
`;

export default typeDefs;
