import { gql } from '@apollo/client';

export const GET_PORTFOLIO = gql`
  query GetPortfolio {
    portfolio {
      id
      totalValue
      totalGainLoss
      totalGainLossPercent
      holdings {
        id
        symbol
        name
        shares
        currentPrice
        value
        costBasis
        gainLoss
        gainLossPercent
        sector
        accountType
      }
      accounts {
        id
        type
        name
        value
        gainLossPercent
      }
      sectorAllocation {
        sector
        value
        percentage
      }
      topPerformer {
        symbol
        name
        gainLossPercent
      }
      losingHoldings {
        symbol
        name
        gainLossPercent
      }
    }
  }
`;

export const SEND_MESSAGE = gql`
  mutation SendMessage($content: String!) {
    sendMessage(content: $content) {
      message {
        id
        role
        content
        timestamp
        portfolioCard {
          type
          data
        }
      }
    }
  }
`;
