import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { useSelector } from "react-redux";
import { ResponsiveContainer } from "recharts";
import { getWeeklyChartData } from "../utils/analytics";

const ProgressChart = () => {
  const currentUser = useSelector((state) => state.users.loggedinUser);
  const allHabits = useSelector((state) => state.habits.habits);
  const habits = allHabits.filter((habit) => habit.userId === currentUser?.id);
  const weeklyData = getWeeklyChartData(habits);
  return (
    <div className="w-full min-w-0 bg-white rounded-xl p-3 sm:p-5 shadow-sm">
      <h2 className="text-lg sm:text-xl font-bold text-purple-900 mb-4">
        Your Weekly Chart
      </h2>

      <div className="w-full min-w-0">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={weeklyData}
          margin={{top:5, right:5, left:-15, bottom:5}}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="day"
            tick={{fontSize:11}}
            interval={0} />

            <YAxis 
            tick={{fontSize:11}}
            width={35} />
            
            <Tooltip />
            <Legend wrapperStyle={{fontSize:"12px"}} />
            
            <Bar dataKey="completed" fill="#82ca9d" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default ProgressChart;
