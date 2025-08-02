//  Создание сервера на ExpressJS
const express = require('express')

const app = express()

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))

// app.get('/', (req, res) => {
//     res.sendFile(__dirname + "/index.html")
// })
app.get('/', (req, res) => {
    res.render("index")
})
app.get('/about', (req, res) => {
    res.render("about")
})
// app.get('/about', (req, res) => {
//     res.send('Хукdsds')
//     app.use(express.static('public'))
// })

// app.get('/user/:name/:id', (req, res) => {
//     res.send(`ID: ${req.params.id}. name: ${req.params.name}`)
// })
app.get('/user/:name/:id', (req, res) => {
    res.render("user", {name: req.params.name, id: req.params.id})
})

app.post("/chicken", (req, res) =>{
    let username = req.body.username
    if(username === ''){
        return res.redirect('/')
    } else {
        return res.redirect('/user/' + username + "/3")
    }
    
})

app.listen(3000, () => {
    console.log('Старт');
})  





// Создание сервера на NodeJS
// const http = require('http')
// const fs = require('fs')

// let server = http.createServer((req, res)=>{
//     res.writeHead(200, {"Content-Type": 'text/html; charset=utf-8'})
    
//     if(req.url == '/'){
//         fs.createReadStream('./templates/fd.html').pipe(res) 
//     }else if (req.url == '/about'){
//         fs.createReadStream('./templates/about.html').pipe(res) 
//     }else {
//         fs.createReadStream('./templates/error.html').pipe(res) 
//     }
    
// })

// const PORT = 3000
// const HOST = "localhost"

// server.listen(PORT, HOST, ()=> {
//     console.log(`Запущен: http://${HOST}:${PORT}`);
// })





// const fs = require('fs')

// Асинхронное добовление в файл
// fs.readFile('some.txt', 'utf-8', (err, data) => {
//     fs.writeFile('some.txt', data + '\nДа', (err,data) => {
//         console.log("Работает");
//     })
// })

// Асинхронное добовление папки в проект и файла в папку
// fs.mkdir('text-files', () =>{
//     fs.writeFile('./text-files/some.txt', 'hello', () => { })
// })


// Асинхронное удаления папки
// fs.unlink('./text-files/some.txt', ( )=> { 
//     fs.rmdir('./text-files', ( )=> { })
// })