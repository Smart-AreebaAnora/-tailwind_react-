import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
      <p className="text-gray-600 mb-2">{service.description}</p>
      <p className="font-bold mb-3">{service.price}</p>
      <Link
        to={`/service/${service.id}`}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}
