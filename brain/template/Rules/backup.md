# Backup

The brain is a git repository. History stays on this computer unless the user set up a private remote.

1. Search every `.md` file in the brain for anything that looks like a key, token, password or private key. If you find one, stop, show the user the file and line, and do not commit.
2. `git add -A`, then commit with the message `Brain sync YYYY-MM-DD`.
3. If a remote named `origin` exists, check that the repository is private, then `git push origin main`. Never push the brain to a public repository.
4. Tell the user the commit id in one line.
