import { gql } from "@apollo/client";

export const AUTH_USER = gql`
  query AuthUser {
    authUser {
      id
      name
      email
    }
  }
`;

export const GET_USER_AND_NOTES = gql`
  query User($userId: ID!) {
    user(userId: $userId) {
      name
      id
      email
      notes {
        id
        title
        description
      }
    }
  }
`;
