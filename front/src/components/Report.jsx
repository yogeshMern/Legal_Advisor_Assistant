import { Mail, AlertTriangle, Send } from "lucide-react";

const Report = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-black text-gray-100 flex flex-col">
      <section className="p-10 my-8 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center bg-blue-900/30 p-4 rounded-full mb-4">
            <AlertTriangle className="w-10 h-10 text-blue-400" />
          </div>
          <h2 className="text-4xl font-bold mb-4 leading-tight text-white drop-shadow-lg">
            Report an Issue
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Help us improve our service by reporting any issues or concerns
            you've encountered.
          </p>
        </div>
      </section>

      <section className="flex-grow mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gray-800 bg-opacity-90 rounded-2xl shadow-2xl p-6 sm:p-8">
          <div className="flex items-center mb-6">
            <div className="bg-blue-500/20 p-3 rounded-xl mr-4">
              <Mail className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-3xl font-semibold text-blue-400 tracking-wide">
              Contact Support
            </h3>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Report submitted! Thank you.");
            }}
            className="space-y-6"
          >
            <div>
              <label className="flex items-center mb-3 font-medium text-gray-300 text-lg">
                <Mail className="w-5 h-5 mr-2 text-blue-400" />
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                className="w-full rounded-2xl p-4 sm:p-5 bg-gray-900 text-gray-100 border-0 focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-md transition placeholder-gray-500"
              />
            </div>

            <div>
              <label className="flex items-center mb-3 font-medium text-gray-300 text-lg">
                <AlertTriangle className="w-5 h-5 mr-2 text-blue-400" />
                Issue Description
              </label>
              <textarea
                required
                placeholder="Describe the issue in detail..."
                className="w-full rounded-2xl p-4 sm:p-5 bg-gray-900 text-gray-100 border-0 focus:outline-none focus:ring-4 focus:ring-blue-400 shadow-md resize-y min-h-[150px] transition placeholder-gray-500"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="group bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-bold py-4 px-12 rounded-3xl shadow-lg transition-all duration-300 text-lg w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                <span>Submit Report</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Report;
