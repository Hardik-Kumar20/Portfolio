export const fetchGithubData = async (username) => {
    try {
      const [userRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
      ]);
  
      const user = await userRes.json();
      const repos = await repoRes.json();
  
      return { user, repos };
    } catch (error) {
      console.error("Error fetching GitHub data:", error);
      return null;
    }
  };
  
  export const fetchGithubProjects = async (username) => {
    try {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
      );
  
      const repos = await response.json();
  
      const filteredRepos = repos
        .filter((repo) => !repo.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count);
  
      return filteredRepos;
    } catch (error) {
      console.error("Error fetching GitHub projects:", error);
      return [];
    }
  };