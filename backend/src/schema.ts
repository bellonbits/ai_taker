import { gql } from 'apollo-server';

export const typeDefs = gql`
  type User {
    id: ID!
    email: String!
    name: String
    merchant: Merchant
  }

  type Merchant {
    id: ID!
    name: String!
    conversations: [Conversation]
  }

  type Conversation {
    id: ID!
    customerPhone: String!
    platform: String!
    status: String!
    messages: [Message]
    lastMessage: String
    cart: Cart
  }

  type Cart {
    id: ID!
    totalAmount: Float
    items: [CartItem]
    isRecovered: Boolean
  }

  type CartItem {
    name: String
    price: Float
  }

  type Message {
    id: ID!
    content: String!
    senderType: String!
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    me: User
    conversations: [Conversation]
    dashboardStats: DashboardStats
  }

  type DashboardStats {
    totalRevenue: Float
    activeConversations: Int
    recoveredCarts: Int
  }

  type Mutation {
    register(email: String!, password: String!, name: String): AuthPayload
    login(email: String!, password: String!): AuthPayload
    sendMessage(conversationId: ID!, content: String!): Message
    generateAIResponse(conversationId: ID!): String
    logout: Boolean
  }
`;
