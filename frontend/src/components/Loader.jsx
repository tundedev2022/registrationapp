import { ArrowPathIcon } from "@heroicons/react/24/outline";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <ArrowPathIcon className="h-10 w-10 text-blue-500 animate-spin" />
      <p className="mt-2 text-gray-600">{text}</p>
    </div>
  );
}
