/*=============================================
Rutas REST de productos
=============================================*/

var express = require('express');
var router = express.Router();

var db = require('../config/db');

// Listar todos los productos (con filtro opcional por nombre)
router.get('/', function(req, res){

	if(req.query.nombre){

		db.query(
			'SELECT * FROM productos WHERE nombre LIKE ? ORDER BY id ASC',
			['%' + req.query.nombre + '%'],
			function(err, rows){

				if(err){
					return res.status(500).json({ error: err.message });
				}

				res.json(rows);

			}
		);

		return;

	}

	db.query('SELECT * FROM productos ORDER BY id ASC', function(err, rows){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.json(rows);

	});

});

// Detalle de un producto
router.get('/:id', function(req, res){

	db.query('SELECT * FROM productos WHERE id = ?', [req.params.id], function(err, rows){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		if(rows.length === 0){
			return res.status(404).json({ error: 'Producto no encontrado' });
		}

		res.json(rows[0]);

	});

});

// Crear un producto
router.post('/', function(req, res){

	if(!req.body.nombre || !req.body.precio){
		return res.status(400).json({ error: 'El nombre y el precio son obligatorios' });
	}

	var datos = {
		nombre: req.body.nombre,
		precio: req.body.precio,
		stock: req.body.stock || 0
	};

	db.query('INSERT INTO productos SET ?', datos, function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.status(201).json({
			mensaje: 'Producto creado',
			id: result.insertId
		});

	});

});

// Actualizar un producto
router.put('/:id', function(req, res){

	var datos = {
		nombre: req.body.nombre,
		precio: req.body.precio,
		stock: req.body.stock
	};

	db.query('UPDATE productos SET ? WHERE id = ?', [datos, req.params.id], function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		if(result.affectedRows === 0){
			return res.status(404).json({ error: 'Producto no encontrado' });
		}

		res.json({ mensaje: 'Producto actualizado' });

	});

});

// Eliminar un producto
router.delete('/:id', function(req, res){

	db.query('DELETE FROM productos WHERE id = ?', [req.params.id], function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		if(result.affectedRows === 0){
			return res.status(404).json({ error: 'Producto no encontrado' });
		}

		res.json({ mensaje: 'Producto eliminado' });

	});

});

module.exports = router;
