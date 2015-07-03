/*=============================================
Servidor de la API REST de productos
=============================================*/

var express = require('express');
var bodyParser = require('body-parser');

var productos = require('./routes/productos');

var app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', function(req, res){
	res.json({
		nombre: 'API de productos',
		version: '1.0.0',
		endpoints: [
			'GET /productos',
			'GET /productos/:id',
			'POST /productos',
			'PUT /productos/:id',
			'DELETE /productos/:id'
		]
	});
});

app.use('/productos', productos);

// Cualquier otra ruta responde 404 en JSON
app.use(function(req, res){
	res.status(404).json({ error: 'Ruta no encontrada' });
});

var puerto = process.env.PORT || 3000;

app.listen(puerto, function(){
	console.log('API corriendo en el puerto ' + puerto);
});
