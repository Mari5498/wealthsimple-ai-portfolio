import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './resolvers/index.js';
import { mockPortfolio } from './data/portfolio.js';
import { getWelcomeMessage } from './services/mockAI.js';

const PORT = process.env.PORT || 4000;

async function startServer() {
  const app = express();

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // GraphQL endpoint
  app.use('/graphql', expressMiddleware(server));

  // REST endpoint for welcome message (convenience)
  app.get('/api/welcome', (_, res) => {
    const welcome = getWelcomeMessage(mockPortfolio);
    res.json({
      message: {
        id: 'welcome-' + Date.now(),
        role: 'assistant',
        content: welcome.content,
        timestamp: new Date().toISOString(),
        portfolioCard: welcome.portfolioCard,
      },
    });
  });

  // Health check
  app.get('/health', (_, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.listen(PORT, () => {
    console.log(`
🚀 WealthSimple AI Portfolio Mock Server

   GraphQL:  http://localhost:${PORT}/graphql
   REST API: http://localhost:${PORT}/api/welcome
   Health:   http://localhost:${PORT}/health

📊 Mock Portfolio loaded with ${mockPortfolio.holdings.length} holdings
💰 Total value: $${mockPortfolio.totalValue.toLocaleString()}
    `);
  });
}

startServer().catch(console.error);
