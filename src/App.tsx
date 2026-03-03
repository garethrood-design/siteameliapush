function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Privacy Website
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Welcome to your privacy-focused website. Start building your content here.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  Secure
                </h2>
                <p className="text-slate-600">
                  Your data is protected with industry-standard security measures.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  Private
                </h2>
                <p className="text-slate-600">
                  We respect your privacy and never share your information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
