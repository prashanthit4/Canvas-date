# Canvas-date

TypeScript GraphQL subgraph that forwards Redis `canvas-updates` messages into a federated subscription `canvasShapeUpdated(canvasId: ID!)`.

Quick start:

```bash
cd C:\Users\PRASHANTHI\Documents\Canvas-date
npm install
npm run dev
```

Publish a test update:

```bash
npm run publisher -- canvasA
```
