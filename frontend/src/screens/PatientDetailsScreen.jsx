import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import ProgressChart from '../components/ProgressChart.jsx';
import session2Video from '../assets/videos/Physiotherapy_Video.mp4';

const PatientDetailsScreen = () => {
  const { id } = useParams();
  const { patients } = useAppContext();
  const [activeTab, setActiveTab] = useState('info');

  const patient = patients.find(p => p.id === parseInt(id, 10));

  if (!patient) {
    return <div className="p-4">Patient not found.</div>;
  }

  const sortedProgressData = patient.progressData ? [...patient.progressData].sort((a, b) => a - b) : [];

  return (
    <div className="min-h-screen bg-transparent p-3 sm:p-4 w-full">
      <button onClick={() => window.history.back()} className="mb-3 sm:mb-4 text-blue-600 hover:underline text-sm sm:text-base">
        &larr; Back
      </button>

      <div className="bg-white rounded-lg p-3 sm:p-4 shadow">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl flex-shrink-0">
            {patient.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-semibold truncate">{patient.name}</h2>
            <p className="text-gray-600 text-sm sm:text-base truncate">{patient.address}</p>
            <p className="text-gray-600 text-sm sm:text-base">{patient.phone}</p>
            <p className="text-gray-600 text-sm sm:text-base">{patient.dob} • {patient.gender}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-4 border-b mb-4">
          <button
            className={`py-2 px-3 sm:px-4 text-sm sm:text-base ${activeTab === 'info' ? 'border-b-2 border-blue-600 font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            onClick={() => setActiveTab('info')}
          >
            Info
          </button>
          <button
            className={`py-2 px-3 sm:px-4 text-sm sm:text-base ${activeTab === 'progress' ? 'border-b-2 border-blue-600 font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            onClick={() => setActiveTab('progress')}
          >
            Progress
          </button>
          <button
            className={`py-2 px-3 sm:px-4 text-sm sm:text-base ${activeTab === 'comments' ? 'border-b-2 border-blue-600 font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            onClick={() => setActiveTab('comments')}
          >
            Comments
          </button>
          <button
            className={`py-2 px-3 sm:px-4 text-sm sm:text-base ${activeTab === 'sessions' ? 'border-b-2 border-blue-600 font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            onClick={() => setActiveTab('sessions')}
          >
            Sessions
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'info' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800">Age</h3>
                <p className="text-gray-700">{patient.age}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800">Blood Group</h3>
                <p className="text-gray-700">{patient.bloodGroup}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800">Last Visit</h3>
                <p className="text-gray-700">{patient.lastVisit}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg mb-3">
              <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800">Medical Issue</h3>
              <p className="text-gray-700">{patient.medicalIssue || 'N/A'}</p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <h3 className="font-semibold text-base sm:text-lg mb-1 sm:mb-2 text-gray-800">Treatment</h3>
              <p className="text-gray-700">{patient.treatment || 'N/A'}</p>
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div>
            <ProgressChart data={sortedProgressData} labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']} title="Weekly Progress" />
          </div>
        )}

        {activeTab === 'comments' && (
          <div>
            <p>No comments available.</p>
          </div>
        )}

        {activeTab === 'sessions' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-gray-50 p-3 rounded-lg">
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-gray-800">Session 1</h3>
              <div className="rounded-lg overflow-hidden">
                <video
                  width="100%"
                  controls
                  className="w-full h-auto"
                >
                  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-gray-800">Session 2</h3>
              <div className="rounded-lg overflow-hidden">
                <video
                  width="100%"
                  controls
                  className="w-full h-auto"
                >
                  <source src={session2Video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDetailsScreen;
