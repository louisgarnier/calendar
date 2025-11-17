import React from "react";
import {
  signInAccount1,
  signInAccount2,
  signOutAccount1,
  signOutAccount2,
  getAccount1Info,
  getAccount2Info,
  isAccount1Authenticated,
  isAccount2Authenticated,
} from "../utils/authManager";

export default function AuthPanel({ onAuthChange }) {
  const [account1Info, setAccount1Info] = React.useState(null);
  const [account2Info, setAccount2Info] = React.useState(null);
  const [loading1, setLoading1] = React.useState(false);
  const [loading2, setLoading2] = React.useState(false);

  // Check authentication status on mount
  React.useEffect(() => {
    updateAuthStatus();
  }, []);

  const updateAuthStatus = () => {
    setAccount1Info(getAccount1Info());
    setAccount2Info(getAccount2Info());
  };

  const handleSignIn1 = async () => {
    setLoading1(true);
    try {
      const result = await signInAccount1();
      if (result.success) {
        updateAuthStatus();
        onAuthChange?.();
      } else {
        alert(`Sign in failed: ${result.error}`);
      }
    } catch (error) {
      alert(`Sign in error: ${error.message}`);
    } finally {
      setLoading1(false);
    }
  };

  const handleSignIn2 = async () => {
    setLoading2(true);
    try {
      const result = await signInAccount2();
      if (result.success) {
        updateAuthStatus();
        onAuthChange?.();
      } else {
        alert(`Sign in failed: ${result.error}`);
      }
    } catch (error) {
      alert(`Sign in error: ${error.message}`);
    } finally {
      setLoading2(false);
    }
  };

  const handleSignOut1 = async () => {
    try {
      await signOutAccount1();
      updateAuthStatus();
      onAuthChange?.();
    } catch (error) {
      alert(`Sign out error: ${error.message}`);
    }
  };

  const handleSignOut2 = async () => {
    try {
      await signOutAccount2();
      updateAuthStatus();
      onAuthChange?.();
    } catch (error) {
      alert(`Sign out error: ${error.message}`);
    }
  };

  const isAuth1 = isAccount1Authenticated();
  const isAuth2 = isAccount2Authenticated();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Account 1 Panel */}
        <div className="border-2 border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            <h3 className="font-semibold">Account 1</h3>
          </div>
          {isAuth1 && account1Info ? (
            <div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Name:</strong> {account1Info.name || "N/A"}
              </p>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Email:</strong> {account1Info.username}
              </p>
              <p className="text-xs text-green-600 mb-3">Status: Connected</p>
              <button
                onClick={handleSignOut1}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-500 mb-3">Status: Not Connected</p>
              <button
                onClick={handleSignIn1}
                disabled={loading1}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition disabled:opacity-50"
              >
                {loading1 ? "Signing in..." : "Sign In"}
              </button>
            </div>
          )}
        </div>

        {/* Account 2 Panel */}
        <div className="border-2 border-green-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
            <h3 className="font-semibold">Account 2</h3>
          </div>
          {isAuth2 && account2Info ? (
            <div>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Name:</strong> {account2Info.name || "N/A"}
              </p>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Email:</strong> {account2Info.username}
              </p>
              <p className="text-xs text-green-600 mb-3">Status: Connected</p>
              <button
                onClick={handleSignOut2}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-500 mb-3">Status: Not Connected</p>
              <button
                onClick={handleSignIn2}
                disabled={loading2}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition disabled:opacity-50"
              >
                {loading2 ? "Signing in..." : "Sign In"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

