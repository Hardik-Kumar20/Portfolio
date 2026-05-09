import { useEffect, useState } from "react";
import { fetchGithubData } from "../utils/github";
import GithubStats from "../components/GithubStats";
import RepoCard from "../components/RepoCard";
import Reveal from "../components/Reveal";

export default function Github() {
  const [data, setData] = useState(null);
  const username = "Hardik-Kumar20"; // change this

  useEffect(() => {
    fetchGithubData(username).then(setData);
  }, []);

  if (!data) {
    return (
      <section className="py-20 text-center">
        <p className="text-gray-400">Loading GitHub data...</p>
      </section>
    );
  }

  const { user, repos } = data;

  return (
    <Reveal>
    <section id="github" className="py-20 px-6">

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        GitHub Activity
      </h2>

      {/* Stats */}
      <GithubStats user={user} />

      {/* Top Repos */}
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.slice(0, 6).map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>

    </section>
    </Reveal>
  );
}