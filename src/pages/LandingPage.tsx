import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="w-full flex justify-between items-center px-8 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-orange-600">MandirSarthi</h1>
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <a href="#for-pilgrims">For Pilgrims</a>
          <a href="#for-authorities">For Authorities</a>
          <a href="#how-it-works">How It Works</a>
        </nav>
        <div className="flex gap-4">
          <Button variant="outline" onClick={() => navigate("/authority")}>
            Admin Login
          </Button>
          <Button
            className="bg-orange-600 text-white hover:bg-orange-700"
            onClick={() => window.open("https://play.google.com", "_blank")}
          >
            Download App
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white text-center py-20 px-6">
        <img
          src="https://s7ap1.scene7.com/is/image/incredibleindia/dwarkadish-temple-dwarka-city-hero?qlt=82&ts=1726734871167"
          alt="Dwarkadish Temple, Dwarka"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">
            Your Spiritual Journey, Simplified.
          </h2>
          <p className="mt-4 text-lg text-gray-200">
            Experience peace and devotion without the stress of crowds, queues,
            and parking. MandirSarthi is your trusted companion for a divine
            temple visit.
          </p>
          <Button
            className="mt-6 bg-orange-600 text-white hover:bg-orange-700"
            onClick={() => navigate("/book-token")} // ✅ fixed
          >
            Get the Pilgrim App
          </Button>
        </div>
      </section>

      {/* Features for Pilgrims */}
      <section id="for-pilgrims" className="py-16 px-6 bg-gray-50 text-center">
        <h3 className="text-2xl font-bold mb-10">
          A Divine Experience for Every Pilgrim
        </h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold">Smart Booking System</h4>
              <p className="mt-2 text-gray-600">
                Book your darshan slot online & get a QR code token with an
                estimated waiting time.
              </p>
              <Button className="mt-4" onClick={() => navigate("/book-token")}>
                {/* ✅ fixed */}
                Book Token
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold">Live Crowd Heatmap</h4>
              <p className="mt-2 text-gray-600">
                View a real-time map of crowd density across the temple complex.
              </p>
              <Button
                className="mt-4"
                onClick={() => navigate("/crowd-status")} // ✅ fixed
              >
                Check Live Status
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold">Intelligent Parking</h4>
              <p className="mt-2 text-gray-600">
                Get guided to the nearest available parking slots with
                turn-by-turn navigation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold">Emergency Alerts</h4>
              <p className="mt-2 text-gray-600">
                Receive instant alerts & SOS notifications for smooth emergency
                handling.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Authorities Section */}
      <section id="for-authorities" className="py-16 px-6 text-center">
        <h3 className="text-2xl font-bold mb-10">
          Empowering Temple Authorities
        </h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <h4 className="font-semibold">Live Monitoring</h4>
              <p className="mt-2 text-gray-600">
                Get real-time overview of crowd density & parking across the
                temple.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h4 className="font-semibold">AI-Powered Predictions</h4>
              <p className="mt-2 text-gray-600">
                Advanced models predict peak hours & prevent overcrowding.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h4 className="font-semibold">Emergency Management</h4>
              <p className="mt-2 text-gray-600">
                Centralized SOS alerts with intelligent instructions for swift
                response.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Steps Section */}
      <section
        id="how-it-works"
        className="py-16 px-6 bg-gray-50 text-center"
      >
        <h3 className="text-2xl font-bold mb-10">A Simple Path to Peace</h3>
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
          <div>
            <div className="text-orange-600 text-4xl mb-2">①</div>
            <h5 className="font-semibold">Book Your Slot</h5>
          </div>
          <div>
            <div className="text-orange-600 text-4xl mb-2">②</div>
            <h5 className="font-semibold">Navigate & Park</h5>
          </div>
          <div>
            <div className="text-orange-600 text-4xl mb-2">③</div>
            <h5 className="font-semibold">Get Live Updates</h5>
          </div>
          <div>
            <div className="text-orange-600 text-4xl mb-2">④</div>
            <h5 className="font-semibold">Peaceful Darshan</h5>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-8">
        <h4 className="text-white text-lg mb-4">
          Begin Your Peaceful Journey Today
        </h4>
        <div className="flex justify-center gap-4 mb-6">
          <Button
            className="bg-orange-600 text-white hover:bg-orange-700"
            onClick={() => navigate("/book-token")} // ✅ fixed
          >
            Start Booking
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/crowd-status")} // ✅ fixed
          >
            Check Live Status
          </Button>
        </div>
        <p className="text-sm">© 2024 MandirSarthi™. All Rights Reserved.</p>
        <div className="mt-2 text-xs flex justify-center gap-4">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
