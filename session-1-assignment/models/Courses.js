module.exports = (sequelize, DataTypes) => {
  const Courses = sequelize.define("Courses", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fees: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });

  return Courses;
};
