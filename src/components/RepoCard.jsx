export default function RepoCard({ repo }) {
    return (
      <div className="bg-white/5 p-4 rounded-xl border border-white/10 hover:scale-[1.02] transition">
  
        <h3 className="font-semibold">{repo.name}</h3>
  
        <p className="text-sm text-gray-400 mt-2">
          {repo.description || "No description"}
        </p>
  
        <div className="flex justify-between mt-4 text-sm text-gray-400">
          <span>⭐ {repo.stargazers_count}</span>
          <span>{repo.language}</span>
        </div>
  
        <a
          href={repo.html_url}
          target="_blank"
          className="block mt-4 text-sm underline"
        >
          View Repo
        </a>
      </div>
    );
  }