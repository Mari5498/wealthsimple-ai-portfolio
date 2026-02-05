export const typeDefs = `#graphql
  enum AccountType {
    TFSA
    RRSP
    TRADING
    CHEQUING
  }

  type Holding {
    id: ID!
    symbol: String!
    name: String!
    shares: Float!
    currentPrice: Float!
    value: Float!
    costBasis: Float!
    gainLoss: Float!
    gainLossPercent: Float!
    sector: String!
    accountType: AccountType!
  }

  type Account {
    id: ID!
    type: AccountType!
    name: String!
    value: Float!
    gainLossPercent: Float
  }

  type SectorAllocation {
    sector: String!
    value: Float!
    percentage: Float!
  }

  type Portfolio {
    id: ID!
    userId: String!
    totalValue: Float!
    totalGainLoss: Float!
    totalGainLossPercent: Float!
    holdings: [Holding!]!
    accounts: [Account!]!
    sectorAllocation: [SectorAllocation!]!
    topPerformer: Holding
    worstPerformer: Holding
    losingHoldings: [Holding!]!
  }

  type ChatMessage {
    id: ID!
    role: String!
    content: String!
    timestamp: String!
    portfolioCard: PortfolioCard
  }

  type PortfolioCard {
    type: String!
    data: String!  # JSON stringified data
  }

  type ChatResponse {
    message: ChatMessage!
  }

  type Query {
    portfolio: Portfolio!
    holding(symbol: String!): Holding
    account(type: AccountType!): Account
  }

  type Mutation {
    sendMessage(content: String!): ChatResponse!
  }
`;