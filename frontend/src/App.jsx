import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext.jsx';
import BottomNavigation from './components/BottomNavigation.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import PatientDetailsScreen from './screens/PatientDetailsScreen.jsx';
import DoctorProfileScreen from './screens/DoctorProfileScreen.jsx';
import ReportDetailsScreen from './screens/ReportDetailsScreen.jsx';
import { MantineProvider } from '@mantine/core';
import ChangeAddressScreen from './screens/ChangeAddressScreen.jsx';
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen.jsx';
import HelpScreen from './screens/HelpScreen.jsx';
import ChangeMobileScreen from './screens/ChangeMobileScreen.jsx';
import EditProfileScreen from './screens/EditProfileScreen.jsx';


const AppLayout = () => {

  return (
    <div
      className="min-h-screen flex"
      style={{ background: `white` }}
    >
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/patients/:id" element={<PatientDetailsScreen />} />
          <Route path="/profile" element={<DoctorProfileScreen />} />
          <Route path="/reports" element={<ReportDetailsScreen />} />
          <Route path="/change-address" element={<ChangeAddressScreen />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyScreen />} />
          <Route path="/help" element={<HelpScreen />} />
          <Route path="/change-mobile" element={<ChangeMobileScreen />} />
          <Route path="/edit-profile" element={<EditProfileScreen />} />
        </Routes>
        <BottomNavigation />
      </div>
    </div>
  );
};

const PhysioTrackApp = () => {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <AppProvider>
        <Router>
          <AppLayout />
        </Router>
      </AppProvider>
    </MantineProvider>
  );
};

export default PhysioTrackApp;
