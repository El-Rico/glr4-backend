import moment from "moment-timezone";

export default async function addLessons(
  strapi,
  newDays,
  timeHour,
  timeMinutes,
  classId,
  capacity
) {
  const date = moment.tz(
    {
      year: newDays.getFullYear(),
      month: newDays.getMonth(),
      day: newDays.getDate(),
      hour: timeHour,
      minute: timeMinutes,
    },
    "Europe/Amsterdam"
  );

  const weekNumber = date.week();
  const filterEvenOdd = weekNumber % 2 === 0 ? "odd" : "even";

  const classData = await strapi.entityService.findOne(
    "api::class.class",
    classId,
    {
      populate: { users_permissions_users: true },
    }
  );

  // Filter alle cursisten die niet elke week komen
  const filteredClassData = classData.users_permissions_users.filter(
    (user) => user.occupation !== filterEvenOdd
  );

  let userIds = [];
  filteredClassData.map((user) => userIds.push(user.id));

  const entry = await strapi.entityService.create("api::lesson.lesson", {
    data: {
      date: date.toISOString(),
      capacity: capacity,
      class: classId,
      users_permissions_users: userIds,
      publishedAt: Date.now(),
    },
  });
}
