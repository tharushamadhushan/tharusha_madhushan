const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 border-r-purple-500 rounded-full animate-spin [animation-duration:0.8s]"></div>
        <div className="absolute inset-1 border-4 border-transparent border-b-indigo-500 border-l-purple-500 rounded-full animate-spin [animation-duration:1.2s]"></div>
      </div>
      <p className="mt-4 text-lg font-medium text-gray-700 animate-pulse">
        Loading Portfolio...
      </p>
    </div>
  );
};

export default Loading;