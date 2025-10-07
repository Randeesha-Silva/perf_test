export const getRandomInt = () => {
    return Math.floor(Math.random() * 10);
};

export const getRandomDate = () => {
    const randomInt = Math.floor(Math.random() * 60) + 1;

    const now = new Date();

    const startDate = new Date(now);
    startDate.setDate(now.getDate() - randomInt);
    const formattedStartDate = startDate.toISOString().slice(0, 10);

    const endDate = new Date(now);
    endDate.setDate(now.getDate() + randomInt);
    const formattedEndDate = endDate.toISOString().slice(0, 10);

    return { formattedStartDate, formattedEndDate };
};
