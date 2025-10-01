"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Header / Hero Section */}
      <header className="bg-gradient-to-r from-purple-700 to-blue-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Welcome to SocialHub</h1>
        <p className="mt-4 text-lg md:text-xl">
          Your all-in-one Social Media App – Connect, Share & Explore
        </p>

        {/* Download Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          {/* Google Play */}
          <a
            href="https://play.google.com/store/apps/details?id=yourapp"
            target="_blank"
          >
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              width={200}
              height={60}
            />
          </a>

          {/* App Store */}
          <a href="https://apps.apple.com/app/idXXXXXXXX" target="_blank">
            <Image
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Download on the App Store"
              width={200}
              height={60}
            />
          </a>

          {/* APK Direct Download */}
          <a href="/base.apk" download>
            <Image
              src="https://img.icons8.com/color/452/android-os.png"
              alt="Download APK"
              width={60}
              height={60}
            />
          </a>
        </div>

        {/* Big CTA */}
        <a
          href="/base.apk"
          download
          className="inline-block mt-10 px-8 py-4 bg-orange-600 hover:bg-orange-700 rounded-xl text-lg font-semibold shadow-lg transition"
        >
          ⬇️ Download Now
        </a>
      </header>

      {/* Features Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-5xl mx-auto">
          {[
            "📸 Share Photos & Videos",
            "🎬 Create & Watch Reels",
            "💬 Chat with Friends",
            "🔔 Real-time Notifications",
            "🌎 Explore Trending Content",
            "👤 Manage Your Profile",
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-2xl p-6 text-lg font-medium"
            >
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-16 px-6 text-center bg-gray-100">
        <h2 className="text-3xl font-bold">App Screenshots</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-6xl mx-auto">
          {["screenshot1.jpg", "screenshot2.jpg", "screenshot3.jpg", "screenshot4.jpg", "screenshot5.jpg", "screenshot6.jpg"].map(
            (src, idx) => (
              <Image
                key={idx}
                src={`/${src}`}
                alt={`App Screenshot ${idx + 1}`}
                width={300}
                height={600}
                className="rounded-xl shadow-lg"
              />
            )
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-auto">
        © 2025 SocialHub. All rights reserved.
      </footer>
    </div>
  );
}
