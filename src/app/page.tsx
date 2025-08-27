
export default function Home() {
  return (
    <div className="flex items-center justify-center w-screen h-screen bg-gray-100">
      <main className="bg-white h-140 w-110 rounded-3xl p-7">
        <h1 className="text-xl font-bold">Appearance</h1>
        <h2 className="text-xs text-gray-300 flex">Set or customize your preferences for the system</h2>
        <hr className="my-1.5 border border-gray-300"></hr>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-sm font-medium">Language</h1>
            <h2 className="text-xs text-gray-300 flex">Select the language of the platform</h2>

          </div>
          <div className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 bg-white">
            English
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>

        <div>
          <p className="text-sm font-medium mb-2">Interface theme</p>
          <p className="text-xs text-gray-300 flex mb-2">Customize your application appearance</p>
          <div className="flex space-x-4">
            <div className="border-2 border-gray-300 rounded-lg p-3 w-1/3 flex flex-col items-center text-sm">
              <div className="bg-gradient-to-r from-purple-200 to-gray-100 h-16 w-full rounded mb-2"></div>
              <span className="text-gray-500">Auto</span>
            </div>
            <div className="border-2 border-indigo-500 rounded-lg p-3 w-1/3 flex flex-col items-center text-sm">
              <div className="bg-white border border-gray-300 h-16 w-full rounded mb-2"></div>
              <span className="text-gray-700">Light</span>
            </div>
            <div className="border-2 border-gray-300 rounded-lg p-3 w-1/3 flex flex-col items-center text-sm">
              <div className="bg-gradient-to-r from-indigo-700 to-purple-800 h-16 w-full rounded mb-2"></div>
              <span className="text-gray-200">Dark</span>
            </div>
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-sm font-medium mb-2">Accent color</h1>
            <h2 className="text-xs text-gray-300 flex mb-2">Pick your platform&rsquo;s main color</h2>

          </div>

          <div className="flex space-x-3">
            <div className="w-5 h-5 rounded-full bg-red-400 border-2 border-white shadow"></div>
            <div className="w-5 h-5 rounded-full bg-orange-400"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300"></div>
            <div className="w-5 h-5 rounded-full bg-green-400"></div>
            <div className="w-5 h-5 rounded-full bg-blue-400"></div>
            <div className="w-5 h-5 rounded-full bg-purple-400"></div>
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>

        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Reduce motion</span>
            <div className="relative inline-block w-10 mr-2 align-middle select-none">
              <div className="w-10 h-5 bg-indigo-500 rounded-full shadow-inner"></div>
              <div className="absolute left-5 top-0.5 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Auto play</span>
          <div className="relative inline-block w-10 mr-2 align-middle select-none">
            <div className="w-10 h-5 bg-indigo-500 rounded-full shadow-inner"></div>
            <div className="absolute left-5 top-0.5 w-4 h-4 bg-white rounded-full shadow"></div>
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">High quality photo</span>
          <div className="relative inline-block w-10 mr-2 align-middle select-none">
            <div className="w-10 h-5 bg-gray-300 rounded-full shadow-inner"></div>
            <div className="absolute right-5 top-0.5 w-4 h-4 bg-white rounded-full shadow"></div>
          </div>
        </div>
        <hr className="my-1.5 border border-gray-300"></hr>
        <div className="flex flex-row gap-2 mt-4 justify-between">
          <h2 className="text-gray-300 flex">Reset to default</h2>
          <span className="bg-white border border-gray-300 px-3 py-1 rounded text-xs">Cancel</span>
          <span className="bg-blue-700 border border-gray-300 text-white px-3 py-1 rounded text-xs">Save Preferences</span>
        </div>


      </main>
    </div>
  );
}