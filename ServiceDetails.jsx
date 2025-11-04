import { useParams } from "react-router-dom";
import { services } from "../data/services";

export default function ServiceDetails() {
  const { id } = useParams();
  const service = services.find((s) => s.id === parseInt(id));

  if (!service) {
    return <div className="text-center py-20 text-gray-600">Service not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
      <p className="text-gray-700 mb-3">{service.description}</p>
      <p className="text-lg font-semibold mb-4">Price: {service.price}</p>
      <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
        Hire Now
      </button>
    </div>
  );
}
