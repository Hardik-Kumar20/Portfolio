export default function GithubStats({ user }) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
  
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-2xl font-bold">{user.public_repos}</p>
          <p className="text-gray-400 text-sm">Repos</p>
        </div>
  
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-2xl font-bold">{user.followers}</p>
          <p className="text-gray-400 text-sm">Followers</p>
        </div>
  
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-2xl font-bold">{user.following}</p>
          <p className="text-gray-400 text-sm">Following</p>
        </div>
  
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-2xl font-bold">{user.public_gists}</p>
          <p className="text-gray-400 text-sm">Gists</p>
        </div>
  
      </div>
    );
  }