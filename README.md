# tembo-release-demo

A small repository for a demo: a [Tembo](https://tembo.io) agent maintains its releases, and reaches GitHub through [1Claw](https://1claw.co), so the GitHub token is never in the agent's sandbox.

The agent can read this repository and open pull requests. Anything else, such as deleting a branch or the repository, is refused by 1Claw before the token is used.
