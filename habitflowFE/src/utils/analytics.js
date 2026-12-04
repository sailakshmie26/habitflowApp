const getDateKey = (date) =>{
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-")
}


export const getWeeklyChartData = (habits) => {
  const today = new Date();

  return Array.from({length:7}, (_, index) =>{
    const date = new Date(today);
    date.setDate(today.getDate() - 6 + index);

    const dateKey = getDateKey(date);

    const completed = habits.filter((habit) => 
      habit.completedDates?.includes(dateKey)
    ).length;
    
  return {
  day: date.toLocaleString("en-US",{
    weekday: "short",
  }),
  completed,
  }
  })

};

export const getCompletionPercentage = (habits) => {
  if(!habits.length) return 0;
  const today = new Date();

  const lastSevenDays = Array.from(
    {length: 7},
    (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - 6 + index);
      return getDateKey(date)
    }
  );

  const totalCompleted = habits.reduce((total, habit) => {
    const count = (habit.completedDates || []).filter(
      (date) => lastSevenDays.includes(date)
    ).length;

    return total + count;
  }, 0);

  const totalPossible = habits.length*7;

  return Math.min(
    100,
    Math.round((totalCompleted / totalPossible) * 100)
  )
}