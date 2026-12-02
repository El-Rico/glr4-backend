import addLessons from "../src/cron.server";

export default {
  myJob: {
    task: async ({ strapi }) => {
      const date = new Date();
      const currentMonth = date.getMonth();
      const currentYear = date.getFullYear();

      console.log("CRON JOB STARTED");

      const newDays = new Date(currentYear, currentMonth + 1, 1, 0, 0);
      const endDate = new Date(currentYear, currentMonth + 2, 1, 0, 0);

      while (newDays < endDate) {
        // MAANDAG
        if (newDays.getDay() === 1) {
          await addLessons(strapi, newDays, 9, 30, 1, 6); // Date, hour, minutes, classId, capacity
          await addLessons(strapi, newDays, 12, 30, 2, 6);
          await addLessons(strapi, newDays, 19, 0, 3, 6);
        }
        // DINSDAG
        if (newDays.getDay() === 2) {
          await addLessons(strapi, newDays, 19, 0, 4, 6);
        }
        // DONDERDAG
        if (newDays.getDay() === 4) {
          await addLessons(strapi, newDays, 9, 30, 5, 6);
          await addLessons(strapi, newDays, 12, 30, 6, 7); // Les met Barney
          await addLessons(strapi, newDays, 19, 0, 7, 6);
        }
        // VRIJDAG
        if (newDays.getDay() === 5) {
          await addLessons(strapi, newDays, 9, 30, 8, 6);
          await addLessons(strapi, newDays, 12, 30, 9, 6);
        }
        // ZATERDAG
        if (newDays.getDay() === 6) {
          await addLessons(strapi, newDays, 10, 0, 10, 6);
        }

        newDays.setDate(newDays.getDate() + 1);
      }

      console.log("CRON JOB FINISHED");
    },
    options: {
      rule: "15 14 2 * *", // At 14:15 on day-of-month 2
      tz: "Europe/Amsterdam",
    },
  },
};
