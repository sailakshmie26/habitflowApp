export const calculateStreak = (completedDates) => {
    if(!completedDates || completedDates.length === 0)
        return 0;

    const dates = [...new Set(completedDates)].sort().reverse();

    let today = new Date();

    const todayStr = 
    `${today.getFullYear()}-`+
    `${String(today.getMonth() + 1).padStart(2, "0")}-`+
    `${String(today.getDate()).padStart(2, "0")}`;

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() -1);
    
    const yesterdayStr = 
    `${yesterday.getFullYear()}-`+
    `${String(yesterday.getMonth()+ 1).padStart(2, "0")}-`+
    `${String(yesterday.getDate()).padStart(2, "0")}`;

    if(
        dates[0] !== todayStr &&
        dates[0] !== yesterdayStr
    ){
        return 0;
    }

    let streak = 0;

    let expectedDate = new Date(
        dates[0] + "T12:00:00"
    );

    for(const date of dates){
        const expectedStr = 
        `${expectedDate.getFullYear()}-`+
        `${String(expectedDate.getMonth() + 1).padStart(2, "0")}-`+
        `${String(expectedDate.getDate()).padStart(2, "0")}`;

        if(date !== expectedStr){
            break;
        }
        streak++;

        expectedDate.setDate(expectedDate.getDate() - 1);
    }
    return streak;



}