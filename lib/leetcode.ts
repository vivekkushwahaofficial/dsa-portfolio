import { request, gql } from "graphql-request";

const endpoint = "https://leetcode.com/graphql";

const query = gql`
  query userProblemsSolved($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

type Submission = {
    difficulty: string;
    count: number;
};

type Response = {
    matchedUser: {
        submitStatsGlobal: {
            acSubmissionNum: Submission[];
        };
    };
};

export async function getLeetCodeLiveStats(username: string) {
    const data = await request<Response>(endpoint, query, { username });

    const stats = data.matchedUser.submitStatsGlobal.acSubmissionNum;

    return {
        totalSolved: stats.find((x) => x.difficulty === "All")?.count ?? 0,
        easy: stats.find((x) => x.difficulty === "Easy")?.count ?? 0,
        medium: stats.find((x) => x.difficulty === "Medium")?.count ?? 0,
        hard: stats.find((x) => x.difficulty === "Hard")?.count ?? 0,
    };
}