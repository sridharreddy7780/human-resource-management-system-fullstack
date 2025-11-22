const { Sequelize, DataTypes } = require('sequelize')
const path = require('path')

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../hrms.sqlite'),
  logging: false
})

// MODELS
const Organisation = sequelize.define('Organisation', {
  name: { type: DataTypes.STRING, allowNull: false }
})

const User = sequelize.define('User', {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: 'admin' }
})

const Employee = sequelize.define('Employee', {
  first_name: DataTypes.STRING,
  last_name: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  job_title: DataTypes.STRING
})

const Team = sequelize.define('Team', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT
})

const EmployeeTeam = sequelize.define('EmployeeTeam', {})

const AuditLog = sequelize.define('AuditLog', {
  action: { type: DataTypes.STRING, allowNull: false },
  entity_type: DataTypes.STRING,
  entity_id: DataTypes.INTEGER,
  details: DataTypes.JSON
})

// RELATIONS
Organisation.hasMany(User, { foreignKey: 'organisation_id' })
User.belongsTo(Organisation, { foreignKey: 'organisation_id' })

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' })
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' })

Organisation.hasMany(Team, { foreignKey: 'organisation_id' })
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' })

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employee_id' })
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'team_id' })

Organisation.hasMany(AuditLog, { foreignKey: 'organisation_id' })
AuditLog.belongsTo(Organisation, { foreignKey: 'organisation_id' })
User.hasMany(AuditLog, { foreignKey: 'user_id' })
AuditLog.belongsTo(User, { foreignKey: 'user_id' })

async function syncDb() {
  await sequelize.sync() // fine for assignment; in real world use migrations
}

module.exports = {
  sequelize,
  syncDb,
  Organisation,
  User,
  Employee,
  Team,
  EmployeeTeam,
  AuditLog
}
