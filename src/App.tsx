import React, { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const App: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [editStudent, setEditStudent] = useState<any>(null);

  const refresh = () => setRefreshFlag(!refreshFlag);

  // Listen for register toggle events from LoginForm
  useEffect(() => {
    const handleToggleRegister = () => setShowRegister(true);
    window.addEventListener("toggleRegister", handleToggleRegister);
    return () => window.removeEventListener("toggleRegister", handleToggleRegister);
  }, []);

  const handleLogout = () => {
    setLoggedIn(false);
    setEditStudent(null);
    setShowRegister(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {!loggedIn ? (
        <div>
          {showRegister ? (
            <div className="min-h-screen flex items-center justify-center p-4">
              <div className="w-full max-w-4xl">
                {/* Header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
                  <p className="text-gray-600">Register as a new student to get started</p>
                </div>

                {/* Registration Form */}
                <StudentForm refresh={() => {}} />

                {/* Back to Login */}
                <div className="text-center mt-8">
                  <p className="text-gray-600">
                    Already have an account?{" "}
                    <button
                      onClick={() => setShowRegister(false)}
                      className="font-medium text-primary-600 hover:text-primary-500 transition-colors duration-200"
                    >
                      Sign in here
                    </button>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <LoginForm onLogin={() => setLoggedIn(true)} />
          )}
        </div>
      ) : (
        <div className="min-h-screen">
          {/* Navigation Header */}
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <div className="flex-shrink-0 flex items-center">
                    <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <h1 className="text-xl font-bold text-gray-900">Student Management System</h1>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500">
                    Welcome back!
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn-secondary text-sm"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-8">
              {/* Student Form Section */}
              <StudentForm 
                refresh={refresh} 
                editStudent={editStudent}
                onEditComplete={() => setEditStudent(null)}
              />

              {/* Student List Section */}
              <StudentList 
                onEdit={(s) => setEditStudent(s)} 
                refreshFlag={refreshFlag} 
              />
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="text-center text-sm text-gray-500">
                <p>© 2025 Student Management System. Built with React, TypeScript, and Tailwind CSS.</p>
               
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
};

export default App;
