export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-red-600 text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">📰 News Darpan</h1>
          <nav className="space-x-6">
            <a href="#">होम</a>
            <a href="#">भारत</a>
            <a href="#">दुनिया</a>
            <a href="#">टेक</a>
            <a href="#">खेल</a>
            <a href="#">मनोरंजन</a>
          </nav>
        </div>
      </header>

      {/* Breaking News */}
      <div className="bg-yellow-300 text-black p-3 font-semibold text-center">
        🔴 Breaking News: News Darpan वेबसाइट में आपका स्वागत है।
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-4xl font-bold mb-4">
            भारत की ताज़ा खबरें सबसे पहले
          </h2>
          <p className="text-gray-600 text-lg">
            राजनीति, खेल, टेक्नोलॉजी, बिजनेस, मनोरंजन और दुनिया भर की खबरें।
          </p>

          <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">
            Latest News
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">लोकप्रिय कैटेगरी</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "भारत",
            "दुनिया",
            "टेक्नोलॉजी",
            "खेल",
            "मनोरंजन",
            "बिजनेस",
            "स्वास्थ्य",
            "धर्म",
          ].map((item) => (
            <div
              key={item}
              className="bg-white p-5 rounded-xl shadow text-center font-semibold hover:bg-red-600 hover:text-white cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}