const express = require('express');
const router = express.Router();
const AuthController = require('./controllers/AuthController');
const ClientController = require('./controllers/ClientController');
const BreedController = require('./controllers/BreedController');
const PetController = require('./controllers/PetController');
const { authenticate } = require('./middlewares/AuthMiddleware');

router.post('/auth/login', AuthController.Login)
router.post('/auth/register', AuthController.Register)
router.post('/auth/logout', authenticate, AuthController.Logout)
router.get('/auth/user', authenticate, AuthController.getUser)

router.get('/client', authenticate, ClientController.Index)
router.post('/client', authenticate, ClientController.Store)
router.get('/client/:id', authenticate, ClientController.Show)
router.put('/client/:id', authenticate, ClientController.Update)
router.delete('/client/:id', authenticate, ClientController.Destroy)

router.get('/pet', authenticate, PetController.Index)
router.post('/pet', authenticate, PetController.Store)
router.get('/pet/:id', authenticate, PetController.Show)
router.put('/pet/:id', authenticate, PetController.Update)
router.delete('/pet/:id', authenticate, PetController.Destroy)

router.get('/breed', authenticate, BreedController.Index)


module.exports = router;