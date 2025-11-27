module.exports = (sequelize, DataTypes) => {
 const Enrollment = sequelize.define("Enrollment", {
 status: {
 type: DataTypes.STRING,
 defaultValue: "PENDING"
 }
 });
 Enrollment.associate = (models) => {
 Enrollment.belongsTo(models.Student, { foreignKey:"studentId" });
 Enrollment.belongsTo(models.Course, { foreignKey:"courseId" });
 };
 return Enrollment;
};