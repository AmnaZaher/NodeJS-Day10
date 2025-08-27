const app = require('./index');
const register = require('./controllers/registerController');
const login = require('./controllers/loginController');
const users = require('./controllers/usersController');
const deleteUser = require('./controllers/delete-userController');
const loginPage = require('./controllers/loginPageController') // try this ya amona
const registerPage = require('./controllers/registerPageController')
const logout = require('./controllers/logoutController');
const { addStudent, addStudentPost, getStudents} = require('./controllers/add-student');
const { editStudent, editStudentPost, deleteStudent } = require('./controllers/editStudents');

app.get('/login/:name', loginPage )
app.post('/login' , login)

app.get('/register', registerPage)
app.post('/register', register)

app.get('/logout', logout)

app.get('/add-student', addStudent)
app.post('/add-student', addStudentPost)

app.get('/students', getStudents)

app.get('/users', users)

app.post('/delete-user/:username', deleteUser)

app.get('/edit-student/:id', editStudent)
app.post('/edit-student/:id', editStudentPost)
app.post('/edit-student/:id', deleteStudent)

