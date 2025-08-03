export default function AdminPage() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { title: "Total Posts", value: "1,234", change: "+12%" },
          { title: "Active Users", value: "568", change: "+5%" },
          { title: "Comments", value: "3,456", change: "+8%" },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs"
          >
            <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
            <p className="text-2xl font-semibold text-gray-800 mt-1">
              {stat.value}
            </p>
            <p className="text-sm text-green-600 mt-1">
              {stat.change} from last week
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="border border-gray-200 rounded-lg p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex items-start pb-4 border-b border-gray-100 last:border-0"
            >
              <div className="bg-blue-100 rounded-full p-2 mr-3">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">
                  New post created
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  About {i + 1} hour ago
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
