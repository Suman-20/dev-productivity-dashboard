import { FaExclamationTriangle, FaCheckCircle, FaLightbulb } from "react-icons/fa";

const Insights = () => {
  return (
    <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-blue-300">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
          <FaLightbulb size={20} />
        </div>
        <h2 className="text-xl font-bold text-gray-800">
          Insights & Recommendations
        </h2>
      </div>

      {/* Insights list */}
      <div className="space-y-6">

        {/* Insight 1 */}
        <div className="flex items-start gap-4 p-4 bg-red-50 rounded-2xl border-l-4 border-red-400 hover:bg-red-100 transition-colors">
          <div className="bg-red-100 text-red-600 p-3 rounded-full flex-shrink-0">
            <FaExclamationTriangle size={16} />
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800 mb-2">
              Bug rate is increasing, indicating possible gaps in testing before release.
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              <span className="font-semibold text-red-600">Action:</span> Add automated tests and strengthen code review process.
            </p>
          </div>
        </div>

        {/* Insight 2 */}
        <div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-2xl border-l-4 border-yellow-400 hover:bg-yellow-100 transition-colors">
          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full flex-shrink-0">
            <FaExclamationTriangle size={16} />
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800 mb-2">
              Deployment frequency is decreasing, which may slow down delivery.
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              <span className="font-semibold text-yellow-600">Action:</span> Improve CI/CD pipeline to enable faster releases.
            </p>
          </div>
        </div>

        {/* Positive Insight */}
        <div className="flex items-start gap-4 p-4 bg-green-50 rounded-2xl border-l-4 border-green-400 hover:bg-green-100 transition-colors">
          <div className="bg-green-100 text-green-600 p-3 rounded-full flex-shrink-0">
            <FaCheckCircle size={16} />
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800 mb-2">
              PR throughput is increasing, showing improved development productivity.
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              <span className="font-semibold text-green-600">Action:</span> Maintain current workflow and continue optimizing reviews.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Insights;
