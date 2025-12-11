"use client";

import { useState } from "react";

export default function APITestComponent() {
  const [results, setResults] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testAPI = async (endpoint: string, method: string, data?: any) => {
    setLoading(true);
    try {
      const options: RequestInit = {
        method,
        headers: {
          "Content-Type": "application/json",
        },
      };

      if (data) {
        options.body = JSON.stringify(data);
      }

      const response = await fetch(endpoint, options);
      const result = await response.json();
      
      setResults(prev => prev + `\n${method} ${endpoint}: ${response.status} - ${JSON.stringify(result, null, 2)}\n`);
    } catch (error) {
      setResults(prev => prev + `\n${method} ${endpoint}: ERROR - ${error}\n`);
    } finally {
      setLoading(false);
    }
  };

  const runTests = async () => {
    setResults("Starting API Tests...\n");
    
    // Test booking endpoints
    await testAPI("/api/bookings", "GET", null);
    
    // Test tour endpoints  
    await testAPI("/api/tours", "GET", null);
    await testAPI("/api/admin/tours", "GET", null);
    
    // Test admin booking endpoints
    await testAPI("/api/admin/bookings", "GET", null);
    
    setResults(prev => prev + "\nAPI Tests Completed!");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">API Endpoint Tester</h2>
      
      <button
        onClick={runTests}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mb-4 disabled:opacity-50"
      >
        {loading ? "Testing..." : "Run API Tests"}
      </button>
      
      <div className="bg-gray-100 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Test Results:</h3>
        <pre className="whitespace-pre-wrap text-sm">{results}</pre>
      </div>
    </div>
  );
}