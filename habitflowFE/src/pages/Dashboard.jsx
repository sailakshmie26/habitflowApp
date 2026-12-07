import Navbar from "../components/Navbar";
import HabitForm from "../components/HabitForm";
import HabitCard from "../components/HabitCard";
import DashboardStats from "../components/DashboardStats";
import ProgressChart from "../components/ProgressChart";
import Footer from "../components/Footer";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import HabitCalendar from "../components/HabitCalendar";
import { fetchHabits } from "../features/habits/habitSlice";
import AchievementBadges from "../components/AchievementBadges";


const Dashboard = () => {
  
const dispatch = useDispatch();

const loggedinUser = useSelector((state) => state.users.loggedinUser);

useEffect(() => {
  dispatch(fetchHabits())
}, [dispatch])

  return (
    <>
      <Navbar />
      <div className="w-full max-w-7xl mx-auto px-3 p-5 sm:px-6 sm:py-6 bg-gray-50 min-h-screen">
        <h2 className="text-xl sm:text-2xl text-gray-900 font-bold mb-5 sm:mb-6">
          Hello{" "}
          <span className="text-purple-900">{loggedinUser.username}!</span>👋
        </h2>

        <HabitForm />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6">
          <div className="md:col-span-2 space-y-5 sm:space-y-6 min-w-0">
            <HabitCard />
            <ProgressChart />
            <HabitCalendar />
          </div>

          <div className="space-y-5 sm:space-y-6 ms:mt-0 min-w-0">
            <DashboardStats />
            <AchievementBadges />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;