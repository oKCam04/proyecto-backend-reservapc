/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/authController'
import EquiposComputoController from '#controllers/equipos_computos_controller'
import AuthJwt from '#middleware/jwt_auth'
import ReservaEquiposController from '#controllers/reserva_equipos_controller'
import UsuarioController from '#controllers/usuarios_controller'

//ruta auth públicas
router.post('/auth/login', [AuthController, 'login'])
router.post('/auth/register', [AuthController, 'register'])


//equipoComputo
router
  .group(() => {
    router.get('/', [EquiposComputoController, 'getAll'])
    router.get('/:id', [EquiposComputoController, 'getById'])
    router.post('/', [EquiposComputoController, 'create'])
    router.put('/:id', [EquiposComputoController, 'update'])
    router.delete('/:id', [EquiposComputoController, 'delete'])
  })
  .prefix('/equipo')
  .use(new AuthJwt().handle)

//reserva pc

router
  .group(() => {
    router.get('/', [ReservaEquiposController, 'getAll'])
    router.get('/:id', [ReservaEquiposController, 'getById'])
    router.post('/', [ReservaEquiposController, 'create'])
    router.put('/:id', [ReservaEquiposController, 'update'])
    router.delete('/:id', [ReservaEquiposController, 'delete'])
  })
  .prefix('/reservapc')
  .use(new AuthJwt().handle)

//usuario

router
  .group(() => {
    router.get('/', [UsuarioController, 'getAll'])
    router.get('/:id', [UsuarioController, 'getById'])
    router.put('/:id', [UsuarioController, 'update'])
    router.delete('/:id', [UsuarioController, 'delete'])
  })
  .prefix('/usuario')
  .use(new AuthJwt().handle)