import { ApolloServer, gql } from "apollo-server";
import { ApolloServerPluginLandingPageGraphQLPlayground } from "apollo-server-core";

const typeDefs = gql`
  type SpaceCat {
    name: String
  }

  type Query {
    spaceCat: SpaceCat
  }
`;

interface SpaceCat {
  name: string;
}

const resolvers = {
  Query: {
    spaceCat: (): SpaceCat => {
      return { name: "Joseph" };
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginLandingPageGraphQLPlayground()],
});

server.listen().then(({ url }) => {
  console.log(`🚀  Server ready at ${url}`);
});
