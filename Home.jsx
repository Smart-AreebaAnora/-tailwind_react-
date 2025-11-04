import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center py-20 bg-blue-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to SkillConnect</h1>
      <p className="text-lg text-gray-700 mb-6">
        Hire talented freelancers or offer your own services easily.
      </p>
      <Link
        to="/browse"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Explore Services
      </Link>
    </section>
  );
}
