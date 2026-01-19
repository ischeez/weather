// const http = require ('http');

// const PORT = 3007;

// const server = http.createServer(async(request, response) => {
//     if (request.method === 'GET' && request.url ==='/') {
//         response.setHeader ('Content-Type', 'text/html; charset=utf-8');
//         response.statusCode = 200;
//         response.end(`
//             <form action="/save" method="POST">
//                 <input name="username" placeholder="Ваше имя" />
//                 <button type="submit">Отправить</button>
//             </form>
//         `);

 

//     }else if (request.method == 'POST' && request.url === '/save') {
//         const body = [];

//         request.on('data', (chunk)=> {
//             body.push(chunk);
//             // console.log(`Прилетел кусочек данных: ${chunk}`);
//         });
//         request.on('end',() => {
//             const parseBody = Buffer.concat(body).toString('utf-8');
//             const decodedString = decodeURIComponent(parseBody);
            
//             console.log(`Полное тело запроса: ${decodedString}`);

//             response.setHeader('Content-Type', 'text/html; charset=utf-8');

//             response.statusCode = 200;
//             response.end(`Данные получены вы прислали: ${decodedString}`)



//         });
//     }else if (request.method ==='GET' && (request.url === '/servers' || request.url === '/users')){
//         const data = await fetch('https://gusic.xyz/stats');
        
//         const jsonData = await data.json();
//         console.log(jsonData);

//         response.setHeader('Content-Type', 'text/html; charset=utf-8');
//         response.statusCode = 200;

//             if (request.url ==='/servers'){
//             response.end(`<h1>Количество серверов на данный момент: ${jsonData.servers}</h1>`)

//         }else if (request.url ==='/users'){
//              response.end(`<h1>Количество пользователй на данный момент: ${jsonData.users}</h1>`)
//         }

      



//     }
// });

// server.listen(PORT);

// console.log(`Сервер был запущен по адресу http://localhost:${PORT} `); 


const http = require('http');

const PORT = 3010;

const server = http.createServer(async(request, response)=> {
    if (request.method === 'GET' && request.url === '/weather') {
        const data = await fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true');
        const jsonData = await data.json();
        const temp = jsonData.current_weather.temperature;
        const wind = jsonData.current_weather.windspeed;
        console.log(jsonData);


        response.setHeader('Content-Type','text/html; charset=utf-8');
        response.statusCode = 200;
        response.end(`<h1>Погода сейчас :"В Берлине ${temp} градусов, ветер ${wind} км/ч"</h1>`);
        } else {
            response.statusCode = 404;
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            response.end('Не забывай /weather');
        }
    }
);

server.listen(PORT);

console.log(`Сервер был запущен по адресу http://localhost:${PORT} `);