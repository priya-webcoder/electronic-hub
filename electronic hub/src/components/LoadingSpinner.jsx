const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>

        {/* Glow effect */}
        <div className="absolute inset-0 w-16 h-16 rounded-full bg-indigo-500 opacity-20 animate-ping"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
