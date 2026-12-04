# Personal website

My personal website for weekend projects and blog posts.

## CI and deployments

GitHub Actions runs `pnpm build` for pull requests targeting `main` and pushes to
`main`. To deploy with Vercel, import this GitHub repository in the Vercel
dashboard and leave the framework preset set to Next.js. Vercel then creates
preview deployments for pull requests and production deployments from `main`.

The project uses pnpm 12.26.0 and Node.js 22 in CI. Configure any integration
environment variables you need in Vercel's project settings.
