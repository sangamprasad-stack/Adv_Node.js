module.exports = (sequelize, DataTypes) => {
 const Course = sequelize.define("Course", {
 title: DataTypes.STRING,
 instructor: DataTypes.STRING
 });
 Course.associate = (models) => {
 Course.hasMany(models.Enrollment, { foreignKey:"courseId" });
 };
 return Course;
};