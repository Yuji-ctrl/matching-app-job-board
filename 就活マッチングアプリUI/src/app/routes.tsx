import { createBrowserRouter } from "react-router";
import { MobileLayout } from "./components/MobileLayout";
import { Splash } from "./screens/Splash";
import { Onboarding } from "./screens/Onboarding";
import { RoleSelection } from "./screens/RoleSelection";

// Student
import { StudentSetup } from "./screens/student/Setup";
import { StudentHome } from "./screens/student/Home";
import { StudentMatch } from "./screens/student/Match";
import { StudentChat } from "./screens/student/Chat";
import { StudentSaved } from "./screens/student/Saved";

// Company
import { CompanySetup } from "./screens/company/Setup";
import { CompanyCreateCard } from "./screens/company/CreateCard";
import { CompanyHome } from "./screens/company/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileLayout,
    children: [
      { index: true, Component: Splash },
      { path: "onboarding", Component: Onboarding },
      { path: "role-selection", Component: RoleSelection },
      
      { path: "student/setup", Component: StudentSetup },
      { path: "student/home", Component: StudentHome },
      { path: "student/match/:id", Component: StudentMatch },
      { path: "student/chat/:id", Component: StudentChat },
      { path: "student/saved", Component: StudentSaved },

      { path: "company/setup", Component: CompanySetup },
      { path: "company/create-card", Component: CompanyCreateCard },
      { path: "company/home", Component: CompanyHome },
    ],
  },
]);
