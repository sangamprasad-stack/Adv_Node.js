module.exports = (sequelize, DataTypes) => {
 const Student = sequelize.define("Student", {
 name: { type: DataTypes.STRING, allowNull: false },
 email: { type: DataTypes.STRING, unique: true }
 });
 Student.associate = (models) => {
 Student.hasMany(models.Enrollment, { foreignKey:"studentId" });
 };
 return Student;
};