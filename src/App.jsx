import { StudentProvider, useStudentContext } from "./context/StudentContext";
import StudentSelection from "./pages/StudentSelection";
import DashboardPage from "./pages/DashboardPage";
import ToastStack from "./components/common/ToastStack";
import "./utils/chartSetup";

function AppShell() {
  const { selectedStudent } = useStudentContext();
  return selectedStudent ? <DashboardPage /> : <StudentSelection />;
}

export default function App() {
  return (
    <StudentProvider>
      <AppShell />
      <ToastStack />
    </StudentProvider>
  );
}
