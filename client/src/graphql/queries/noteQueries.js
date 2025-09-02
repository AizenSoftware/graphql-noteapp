import { gql } from "@apollo/client";

export const GET_NOTES = gql`
  query Query {
    getNotes {
      id
      title
      description
      user {
        name
        email
      }
    }
  }
`;
