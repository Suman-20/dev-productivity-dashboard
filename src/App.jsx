import MetricCard from "./component/MetricCard.jsx";
import ChartSection from "./component/ChartSection.jsx";
import Insights from "./component/Insights.jsx";
import { metrics } from "./data/data.js";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Developer Performance Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Summary: Bug rate is high and deployments are low — focus on testing and release frequency.
        </p>
      </div>

      {/* Metrics Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mb-8">
        <MetricCard title="Lead Time" data={metrics.leadTime} unit="days" />
        <MetricCard title="Cycle Time" data={metrics.cycleTime} unit="days" />
        <MetricCard title="Bug Rate" data={metrics.bugRate} unit="%" />
        <MetricCard title="Deployments" data={metrics.deployments} />
        <MetricCard title="PR Throughput" data={metrics.prs} />
      </div>

      {/* Middle Section (Chart + Insights side by side) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Chart */}
        <div className="lg:col-span-2">
          <ChartSection />
        </div>

        {/* Insights */}
        <div>
          <Insights />
        </div>

      </div>

    </div>
  );
}

export default App;
