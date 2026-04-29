import { FaArrowUp, FaArrowDown, FaClock, FaBug, FaRocket, FaCodeBranch } from "react-icons/fa";

const MetricCard = ({ title, data, unit }) => {
  const { value, trend } = data;

  const isBadMetric =
    title === "Lead Time" ||
    title === "Cycle Time" ||
    title === "Bug Rate";

  const isUp = trend === "up";
  const isBad = isBadMetric ? isUp : !isUp;

  const getIcon = () => {
    switch (title) {
      case "Lead Time":
      case "Cycle Time":
        return <FaClock size={20} className="text-blue-500" />;
      case "Bug Rate":
        return <FaBug size={20} className="text-red-500" />;
      case "Deployments":
        return <FaRocket size={20} className="text-green-500" />;
      case "PR Throughput":
        return <FaCodeBranch size={20} className="text-purple-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-gray-300">
      
      {/* Header with Icon and Title */}
      <div className="flex items-center gap-3 mb-4">
        {getIcon()}
        <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">{title}</h2>
      </div>

      {/* Value + Trend */}
      <div className="flex items-center justify-between">
        
        <div>
          <p className="text-4xl font-extrabold text-gray-900">
            {unit === "%" ? `${(value * 100).toFixed(1)}` : value}
            <span className="text-lg ml-1 text-gray-600 font-medium">{unit || ""}</span>
          </p>

          {/* Description */}
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            {title === "Lead Time" && "Time from PR to deployment"}
            {title === "Cycle Time" && "Time from start to completion"}
            {title === "Bug Rate" && "Bugs reported per release"}
            {title === "Deployments" && "Successful monthly releases"}
            {title === "PR Throughput" && "Pull requests merged"}
          </p>
        </div>

        {/* Trend Badge */}
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-bold transition-colors ${
            isBad
              ? "bg-red-100 text-red-700 border border-red-200"
              : "bg-green-100 text-green-700 border border-green-200"
          }`}
        >
          {isUp ? <FaArrowUp size={14} /> : <FaArrowDown size={14} />}
          <span>{isUp ? "Increased" : "Decreased"}</span>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
